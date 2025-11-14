import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#ffffff",
    paddingVertical: 40,
  },
 imagem: {
    width: width * 0.3,
    height: width * 0.3,
    resizeMode: "contain",
    alignSelf: "center", 
     transform: [
    { translateX: -17 },  
    { translateY: -40 }, 
  ],
 },
  
  tabHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 40,
    marginBottom: 25,
  },
  tabText: {
    fontSize: 18,
    color: "#555555", 
    fontWeight: "500",
  },
  activeTab: {
    color: "#006FFD", 
    fontWeight: "700",
    borderBottomWidth: 3,
    borderColor: "#006FFD",
    paddingBottom: 3,
  },

  
  sliderContainer: {
    flexDirection: "row",
    width: width * 2,
  },


  tabPage: {
    width: width,
    paddingHorizontal: 30,
  },

  
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111111", 
    marginBottom: 25,
    textAlign: "center",
  },

 
  input: {
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    padding: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#d1d5db", // cinza claro
    color: "#111111",
    fontSize: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },

 
  button: {
    backgroundColor: "#006FFD",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
    shadowColor: "#006FFD",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 5,
    elevation: 4,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 16,
  },

  
  link: {
     color: "#006FFD", // azul
     fontWeight: "bold",
     textAlign: "center",
  },
text: {
    color: "#71727A", // preto
    fontSize: 14,
    textAlign: "center",
},

Image: {
  width: 20, height: 10
},
});


export default styles;
