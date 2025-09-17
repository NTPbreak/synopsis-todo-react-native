import React from "react";
import { Image, View } from "react-native";
import Card from "./Card";
import Text from "./Text";

interface CardPostProperties {
    category: string;
    status: "publié" | "non publié";
    title: string;
    content: string;
    datePublish: string;
    imageUrl?: string;
    headerText?: string;
}

export default function CardPost({
    category,
    status,
    title,
    content,
    datePublish,
    imageUrl,
    headerText,
}: CardPostProperties) {
    // const statusColor = status === "publié" ? "#28a745" : "#dc3545";

    return (
        <Card variant="default" className="mb-1 bg-zinc-200 overflow-hidden">
            {/* En-tête : Image ou Texte centré */}
            {imageUrl ? (
                <Image
                    source={{ uri: imageUrl }}
                    className="w-full h-40 rounded-t-md"
                    resizeMode="cover"
                />
            ) : headerText ? (
                <View className="grid place-items-cente py-10  bg-white rounded-t-xl ">
                    <Text variant="h2" className="!font-light" align="center">
                        {headerText}
                    </Text>
                </View>
            ) : null}

            <View className="p-4">
                {/* Catégorie et Statut */}
                <View className="flex-row justify-between items-center mb-2">
                    <Text variant="caption" className="font-bold uppercase">
                        {category}
                    </Text>
                    <View className="bg-white p-2 rounded-lg">
                        <Text variant="caption">
                            {status}
                        </Text>
                    </View>
                </View>

                {/* Titre et Contenu */}
                <Text variant="h3" className="!font-light mb-2">
                    {title}
                </Text>
                <Text variant="caption" className="font-bold">Contenu</Text>
                <Text variant="body" className="mb-4" style={{ opacity: 0.8 }}>
                    {content?.length > 100 ? content.substring(0, 100) + "..." : content}
                </Text>

                {/* Date de publication */}
                <View className="flex flex-row gap-1">
                    <Text variant="caption" className="font-bold">Publié le:</Text>
                    <Text variant="caption" align="right" style={{ fontStyle: "italic" }}>
                        {datePublish}
                    </Text>
                </View>
            </View>
        </Card>
    );
}