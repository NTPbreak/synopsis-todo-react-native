import { cn } from "@/lib/utils";
import { X } from "lucide-react-native";
import React, { ReactNode } from "react";
import { ModalProps, Pressable, Modal as RNModal, View } from "react-native";
import Button from "./Button";
import Text from "./Text";

interface CustomModalProps extends ModalProps {
    isVisible: boolean;
    onClose: () => void;
    children: ReactNode;
    size?: 'lg' | 'md' | 'sm',
    title?: string;
}

export default function Modal({
    isVisible,
    onClose,
    size = 'sm',
    children,
    title,
    ...props
}: CustomModalProps) {

    const sizeClasses = {
        lg: "h-[80%]",
        md: "h-[50%]",
        sm: "min-h-[25%]", // Utiliser min-h pour s'adapter au contenu
    };

    return (
        <RNModal
            animationType="fade"
            transparent={true}
            visible={isVisible}
            onRequestClose={onClose}
            {...props}
        >
            <Pressable
                className="flex-1 justify-center items-center bg-black/50"
                onPress={onClose}
            >
                <Pressable
                    className={cn(
                        "bg-white rounded-lg p-5 w-4/5 max-h-[80%] overflow-hidden "
                        , sizeClasses[size] || sizeClasses.sm)}
                    onStartShouldSetResponder={() => true}
                >
                    {title && (
                        <View className="flex-row justify-between items-center mb-4">
                            <Text variant="h3">
                                {title}
                            </Text>
                            <Button onPress={onClose} variant="primary" className="p-1  w-8 h-8 !px-0 !py-0"><X color={'white'} size={16} /></Button>
                        </View>
                    )}
                    <View className="flex-1">{children}</View>
                </Pressable>
            </Pressable>
        </RNModal>
    );
}
