import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import { cn } from "@/lib/utils";
import Post from "@/models/post";
import { PostServices } from "@/services/postServices";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, TextInput, View } from "react-native";

export default function AddPost() {
  const router = useRouter();
  const { userId } = useLocalSearchParams();

  const [title, setTitle] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [status, setStatus] = useState<'published' | 'Not published'>("published");

  const styleInput = "border rounded-md p-3 w-full border-gray-300";

  const handleSave = async () => {
    if (!title || !content || !userId) {
      Alert.alert("Erreur", "Veuillez remplir tout les champs.");
      return;
    }

    setIsLoading(true);
    //@ts-ignore
    const postData: Post = {
      title: title,
      body: content,
      userId: Number(userId),
    };

    const result = await PostServices.addPostForUser([postData]);
    setIsLoading(false);

    if (result.success) {
      Alert.alert("Succès", result.message, [
        { text: "OK", onPress: () => router.back() }
      ]);
    } else {
      Alert.alert("Échec", result.error || "Une erreur est survenue.");
    }
  };


  return (
    <View className="p-4 flex-1 bg-white gap-y-4">
      {/* Titre */}
      <View>
        <Text variant="body" className="font-bold mb-1">Titre</Text>
        <TextInput
          placeholder="Entrez le titre"
          value={title}
          onChangeText={(text) => setTitle(text)}
          className={cn(styleInput)}
        />
      </View>

      {/* Catégorie */}
      <View>
        <Text variant="body" className="font-bold mb-1">Catégorie</Text>
        <TextInput
          placeholder="Entrez la catégorie"
          value={category}
          onChangeText={(text) => setCategory(text)}
          className={cn(styleInput)}
        />
      </View>

      {/* Contenu */}
      <View>
        <Text variant="body" className="font-bold mb-1">Contenu</Text>
        <TextInput
          placeholder="Écrivez votre contenu ici..."
          multiline
          value={content}
          onChangeText={(text) => setContent(text)}
          className={cn('h-20', styleInput)}
          style={{ textAlignVertical: 'top' }}
        />
      </View>

      {/* Status */}
      <View>
        <Text variant="body" className="font-bold mb-1">Statut</Text>
        <View className="flex-row gap-x-3 mt-2" >
          <Button className={`flex-1 ${status !== 'published' ? "!bg-['#efefef'] " : ""}`} onPress={() => setStatus('published')} >
            <Text className={`!text-white ${status !== "published" ? "!text-['#A1A0A0FF']" : ''}`}>Publié</Text>
          </Button>
          <Button className={`flex-1 ${status !== 'Not published' ? "!bg-['#efefef'] " : ""}`} onPress={() => setStatus('Not published')}>
            <Text className={` !text-white ${status !== "Not published" ? "!text-['#A1A0A0FF']" : ''}`}>
              Non Publié
            </Text>
          </Button>
        </View>
      </View>

      <Button title="Enregistrer" titleIndicator="Publication en cours..." indicatorType={2} loading={isLoading} onPress={() => { handleSave() }} />
    </View>
  );
}
