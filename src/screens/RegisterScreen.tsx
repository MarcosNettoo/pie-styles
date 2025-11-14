import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  TextInput,
  Image,
} from "react-native";
import { supabase } from "../lib/supabase";
import styles from "../styles/RegisterScreenStyles";

export default function RegisterScreen({ navigation }: any) {
  // Estados separados corretamente
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister() {
    if (!email || !password) {
      return Alert.alert("Atenção", "Preencha todos os campos!");
    }

    const { error } = await supabase.auth.signUp({ email, password });
    if (error) return Alert.alert("Erro", error.message);

    Alert.alert("Sucesso", "Conta criada com sucesso!");
    navigation.replace("Login");
  }

  return (
    <View style={styles.container}>
      {/* Ícone do usuário */}
      <Image
        source={require("../components/images/utilizador.png")}
        style={styles.imagem}
      />

      {/* Título */}
      <Text style={styles.texto}>Cadastre-se</Text>

      {/* Campo de E-mail */}
      <TextInput
        style={styles.input}
        placeholder="E-mail"
        placeholderTextColor="#a8a8a8"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* Campo de Senha */}
      <TextInput
        style={styles.input}
        placeholder="Senha"
        placeholderTextColor="#a8a8a8"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {/* Botão */}
      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Criar Conta</Text>
      </TouchableOpacity>
    </View>
  );
}
