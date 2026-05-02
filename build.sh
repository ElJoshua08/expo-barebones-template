#!/usr/bin/env bash

set -e

RELEASES_DIR="../releases"
APP_JSON="app.json"

error() {
  echo "Error: $1" >&2
  exit 1
}

version_to_number() {
  IFS='.' read -r major minor patch <<< "$1"
  printf "%d%03d%03d" "$major" "$minor" "$patch"
}

bump_version() {
  local version=$1
  local type=$2

  IFS='.' read -r major minor patch <<< "$version"

  case "$type" in
    patch) patch=$((patch + 1)) ;;
    minor) minor=$((minor + 1)); patch=0 ;;
    major) major=$((major + 1)); minor=0; patch=0 ;;
    *) error "Invalid bump type" ;;
  esac

  echo "$major.$minor.$patch"
}

get_version() {
  jq -r '.expo.version' "$APP_JSON"
}

get_version_code() {
  jq -r '.expo.android.versionCode' "$APP_JSON"
}

set_versions() {
  local v=$1
  local c=$2
  tmp=$(mktemp)
  jq ".expo.version = \"$v\" | .expo.android.versionCode = $c" "$APP_JSON" > "$tmp" && mv "$tmp" "$APP_JSON"
}

# --- checks ---

command -v jq >/dev/null || error "jq required"
command -v eas >/dev/null || error "eas required"
command -v gh >/dev/null || echo "Warning: gh not installed (no release)"

[[ -f "$APP_JSON" ]] || error "app.json not found"
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || error "Not a git repo"

mkdir -p "$RELEASES_DIR"

# --- bump selection ---

echo "Select bump type:"
select BUMP in patch minor major; do
  [[ -n "$BUMP" ]] && break
  echo "Invalid option"
done

CURRENT_VERSION=$(get_version)
CURRENT_CODE=$(get_version_code)

NEW_VERSION=$(bump_version "$CURRENT_VERSION" "$BUMP")
NEW_CODE=$((CURRENT_CODE + 1))
OUTPUT_FILE="$RELEASES_DIR/$NEW_VERSION.apk"

# --- validate version ---

[[ -f "$OUTPUT_FILE" ]] && error "Version already exists"

LATEST_VERSION="0.0.0"

for f in "$RELEASES_DIR"/*.apk; do
  [[ -e "$f" ]] || continue
  v=$(basename "$f" .apk)
  if [[ "$v" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
    if [[ $(version_to_number "$v") -gt $(version_to_number "$LATEST_VERSION") ]]; then
      LATEST_VERSION="$v"
    fi
  fi
done

if [[ $(version_to_number "$NEW_VERSION") -le $(version_to_number "$LATEST_VERSION") ]]; then
  error "Version must be greater than $LATEST_VERSION"
fi

echo
echo "Version: $CURRENT_VERSION -> $NEW_VERSION"
echo "VersionCode: $CURRENT_CODE -> $NEW_CODE"

# --- ask BEFORE build ---

echo
echo "Enter changelog (Ctrl+D to finish):"
CHANGELOG=$(cat)
[[ -z "$CHANGELOG" ]] && CHANGELOG="No changelog"

echo
read -p "Publish GitHub release after build? (y/n): " PUBLISH

# --- update app.json ---

set_versions "$NEW_VERSION" "$NEW_CODE"

# --- git commit ---

git add "$APP_JSON"
git commit -m "Bump to $NEW_VERSION - bump type: $BUMP" || echo "Nothing to commit"

# --- build ---

export CI=1

echo
echo "Building APK..."

eas build \
  --platform android \
  --profile preview \
  --non-interactive \
  --local \
  --output "$OUTPUT_FILE"

echo "Build complete: $OUTPUT_FILE"

# --- publish (no prompt now) ---

if [[ "$PUBLISH" == "y" || "$PUBLISH" == "Y" ]]; then
  command -v gh >/dev/null || error "gh not installed"

  if gh release view "v$NEW_VERSION" >/dev/null 2>&1; then
    error "Release already exists"
  fi

  echo "Publishing release..."

  gh release create "v$NEW_VERSION" "$OUTPUT_FILE" \
    --title "v$NEW_VERSION" \
    --notes "$CHANGELOG"

  echo "Release published: v$NEW_VERSION"
fi

echo "Done."
