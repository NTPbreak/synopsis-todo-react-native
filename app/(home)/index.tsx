import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import UserDetailsActions from "@/components/ui/UserDetailsAction";
import { View } from "react-native";

export default function index() {
  return (
    <View style={{ padding: 10 }}>
      <Text
        variant="h1"
        style={{ fontWeight: "bold", marginTop: 20, marginBottom: 10 }}
      >
        MyHub
      </Text>
      <Text>utilisateurs(7)</Text>
      <UserDetailsActions
        name="patrick"
        email="patrick@gmail.com"
        numero="+ 237 657 047 339"
      />
      <UserDetailsActions
        name="Mafo"
        email="Mafo@gmail.com"
        numero="+ 237 657 047 339"
      />
      <Button style={{ marginTop: 20 }}>
        <Text color="white">Afficher +7</Text>
      </Button>
    </View>
  );
}
