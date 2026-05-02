import { cn } from '@/lib/utils';
import { createContext, useContext, useState, type ReactNode } from 'react';
import {
  Modal,
  Text,
  Pressable,
  View,
  type TextProps,
  type ViewProps,
  PressableProps,
} from 'react-native';
import { Button } from './button';

type DialogContextType = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const DialogContext = createContext<DialogContextType>({
  open: false,
  setOpen: () => {},
});

const useDialog = () => useContext(DialogContext);

type DialogProps = {
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function Dialog({ children, open: controlledOpen, onOpenChange }: DialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (value: boolean) => {
    setInternalOpen(value);
    onOpenChange?.(value);
  };
  return <DialogContext.Provider value={{ open, setOpen }}>{children}</DialogContext.Provider>;
}

function DialogTrigger({ children, ...props }: PressableProps & { children: ReactNode }) {
  const { setOpen } = useDialog();
  return (
    <Pressable onPress={() => setOpen(true)} {...props}>
      {children}
    </Pressable>
  );
}

function DialogContent({ children, ...props }: ViewProps & { children: ReactNode }) {
  const { open, setOpen } = useDialog();
  return (
    <Modal
      visible={open}
      transparent
      navigationBarTranslucent
      statusBarTranslucent
      animationType="fade"
      onRequestClose={() => setOpen(false)}>
      <Pressable className="flex-1 items-center justify-center bg-[#13131366] px-6">
        <View className="bg-card border-border w-full gap-4 rounded-2xl border p-6" {...props}>
          {children}
        </View>
      </Pressable>
    </Modal>
  );
}

function DialogHeader({ children, ...props }: ViewProps & { children: ReactNode }) {
  return (
    <View className="gap-1" {...props}>
      {children}
    </View>
  );
}

function DialogTitle({ children, ...props }: TextProps & { children: ReactNode }) {
  return (
    <Text className="text-foreground text-lg font-semibold" {...props}>
      {children}
    </Text>
  );
}

function DialogDescription({ children, ...props }: TextProps & { children: ReactNode }) {
  return (
    <Text className="text-muted-foreground text-sm leading-relaxed" {...props}>
      {children}
    </Text>
  );
}

function DialogFooter({ children, ...props }: ViewProps & { children: ReactNode }) {
  return (
    <View className="mt-2 flex-row justify-end gap-3" {...props}>
      {children}
    </View>
  );
}

function DialogClose({ children, onPress, className, ...props }: PressableProps) {
  const { setOpen } = useDialog();
  return (
    <Button
      unstyled
      onPress={(e) => {
        setOpen(false);
        onPress?.(e);
      }}
      className={cn('bg-muted text-foreground rounded-md px-4 py-2', className)}
      {...props}>
      {children}
    </Button>
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  useDialog,
};
