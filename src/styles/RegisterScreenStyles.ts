import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window"); 

const styles = StyleSheet.create({
  
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#ffffff", 
  },
  imagem: {
    width: width * 0.3,
    height: width * 0.3,
    resizeMode: "contain",
    alignSelf: "center", 
  },
  
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#000000", 
    fontFamily: "Poppins-Bold",
  },

  
  button: {
    backgroundColor: "#006FFD", 
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
    shadowColor: "#006FFD",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },


  buttonText: {
    color: "#ffffff", 
    textAlign: "center",
    fontWeight: "bold",
    fontFamily: "Poppins-Regular",
    fontSize: 16,
  },

 
  input: {
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    padding: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#d1d5db",
    color: "#000000",
    fontSize: 15,
    fontFamily: "Poppins-Regular",
  },

  
  link: {
    color: "#006FFD",
    textAlign: "center",
    marginTop: 10,
    fontSize: 14,
    fontFamily: "Poppins-Regular",
  },

  texto: {
     fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#006FFD",
    fontFamily: "Poppins-Bold",
    marginRight: 30,
  }
});

export default styles;
