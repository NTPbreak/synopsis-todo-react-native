import { cn } from "@/lib/utils";
import React from "react";
import { View } from "react-native";
import Button, { ButtonProperties } from "./Button";

export default function FloatingButton({
    onPress,
    disabled,
    variant = "primary",
    loading,
    className,
    children,
    style,
    ...props
}: ButtonProperties) {
    return (
        <View
            className={cn("absolute bottom-4 right-4 py-8", className)}
            style={style}
        >
            <Button {...{ onPress, disabled, variant, loading, ...props }} className="w-16 h-16 rounded-full shadow-lg !p-0">
                {children}
            </Button>
        </View>
    );
}