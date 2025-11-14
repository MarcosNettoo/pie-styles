import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Animated,
  Dimensions,
  PanResponder,
  Image,
} from "react-native";
import { supabase } from "../lib/supabase";
import styles from "../styles/loginTabsStyles";


const { width } = Dimensions.get("window");

export default function LoginTabs({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [activeTab, setActiveTab] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;

  const handleSlide = (index: number) => {
    setActiveTab(index);
    Animated.timing(translateX, {
      toValue: -index * width,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > 20,
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < -50 && activeTab === 0) handleSlide(1);
        else if (gestureState.dx > 50 && activeTab === 1) handleSlide(0);
      },
    })
  ).current;

  const handleUserLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) alert(error.message);
    else navigation.navigate("Home");
  };

  const handleAdminLogin = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: adminEmail,
      password: adminPassword,
    });

    if (error) return alert(error.message);

    const { data: userData } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.user?.id)
      .single();

    if (userData?.role === "admin") navigation.navigate("AdminDashboard");
    else alert("Acesso negado. Conta não é de administrador.");
  };

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
           <Image
          source={require("../components/images/denunvisi.png")}
          style={styles.imagem}
          />
      {/* Indicadores de aba */}
      <View style={styles.tabHeader}>
        <Text
          style={[styles.tabText, activeTab === 0 && styles.activeTab]}
          onPress={() => handleSlide(0)}
        >
          Usuário
        </Text>
        <Text
          style={[styles.tabText, activeTab === 1 && styles.activeTab]}
          onPress={() => handleSlide(1)}
        >
          Administrador
        </Text>
      </View>

      {/* Áreas de login animadas */}
      <Animated.View
        style={[
          styles.sliderContainer,
          {
            transform: [{ translateX }],
          },
        ]}
      >
        {/* Login Usuário */}
        <View style={styles.tabPage}>
          <TextInput
            style={styles.input}
            placeholder="E-mail"
            placeholderTextColor="#a8a8a8ff"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#a8a8a8ff"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity style={styles.button} onPress={handleUserLogin}>
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate("Register")}>
            <Text style={styles.text}>
              Não tem conta?{" "}
            <Text style={styles.link}>Cadastre-se</Text>
            </Text>
          </TouchableOpacity>
        </View>

        {/* Login ADM */}
        <View style={styles.tabPage}>
          <TextInput
            style={styles.input}
            placeholder="E-mail do admin"
            placeholderTextColor="#a8a8a8ff"
            value={adminEmail}
            onChangeText={setAdminEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#a8a8a8ff"
            secureTextEntry
            value={adminPassword}
            onChangeText={setAdminPassword}
          />
          <TouchableOpacity style={styles.button} onPress={handleAdminLogin}>
            <Text style={styles.buttonText}>Entrar como Admin</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => handleSlide(0)}>
            <Text style={styles.link}>← Voltar para usuário</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}
