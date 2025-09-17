import { router } from "expo-router";
import { ChevronRight, X } from "lucide-react-native";
import React, { useState } from "react";
import { View } from "react-native";
import Button from "../ui/Button";
import Modal from "../ui/Modal";
import Text from "../ui/Text";
import UserDetails from "./UserDetails";

interface UserDetailsActionsProperties {
  name: string;
  email: string;
  numero: string;
  id?: number;
}

export default function UserDetailsActions({
  name,
  email,
  id,
  numero,
}: UserDetailsActionsProperties) {
  const [isModalVisible, setModalVisible] = useState(false);
  const sizeIcon = 20;

  const user = {
    name: name,
    email: email,
    numero: numero
  };
  const handleDelete = () => {
    // Mettez ici votre logique de suppression
    console.log(`Suppression de l'utilisateur: ${name}`);
    setModalVisible(false);
  };

  return (
    <>
      <UserDetails
        name={name}
        email={email}
        numero={numero}
        className="flex flex-row mt-2 justify-between"
      >
        <View className="flex flex-row gap-2">
          <Button
            className="px-2 py-2" onPress={() => setModalVisible(true)}
          >
            <X color={"white"} width={sizeIcon} height={sizeIcon} />
          </Button>
          <Button
            onPress={() => {
              router.navigate({
                pathname: '/(post)/[id]',
                params: { id: id as number, user: JSON.stringify(user) }
              });
            }}
            variant="dark"
            className="px-2 py-2"
          >
            <ChevronRight color={"white"} width={sizeIcon} height={sizeIcon} />
          </Button>
        </View>
      </UserDetails>
      <Modal
        isVisible={isModalVisible}
        onClose={() => setModalVisible(false)}
        title="Supprimer"
      >
        <Text className="mb-6 text-center">
          Voulez-vous vraiment supprimer cet utilisateur ?
        </Text>
        <View className="flex-row  items-end justify-end gap-x-2">
          <Button variant="secondary" onPress={() => setModalVisible(false)} title="Non" className="" />
          <Button onPress={handleDelete} title="Oui" className="" variant="secondary" />
        </View>
      </Modal>
    </>
  );
}
