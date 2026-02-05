import React from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const LoginScreen = () =>{
  return (
    <View style ={Styles.body} >
      <View style ={Styles.container} >
        <Text style = {Styles.title} >Login</Text> 
         
          <View style ={Styles.inputGroup} >
            <Text style = {Styles.label} >Usuário:</Text>
            <TextInput style={Styles.input} placeholder="Digite seu usuário" />
          </View>
          <View style ={Styles.inputGroup} >
            <Text style = {Styles.label} >Senha:</Text>
            <TextInput style= {Styles.input} placeholder="Digite sua senha" />
          </View>
        <TouchableOpacity style = {Styles.button}>
          <Text>Entrar</Text>
        </TouchableOpacity>
        <Text style= {Styles.erro}>Esqueci minha senha</Text>
      </View>
    </View>
    
  );
};

const Styles = StyleSheet.create({
  body:{
    flex: 1,
    backgroundColor: 'pink',
    justifyContent: 'center',
    alignItems: 'center',
  },

  container:{
    backgroundColor: 'white',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2}, // objeto dentro de outro objeto
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    padding: 30,
    width:300,
    alignItems: 'center'
  },

  title:{
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'pink'
  },

  inputGroup:{
    width: '100%',
    marginBottom: 15
  },

  label:{
    textAlign: 'left',
    marginBottom: 5,
    color: 'pink',
    width: '100%'
  },

  input:{
    width: '100%',
    padding: 10,
    borderWidth: 1,
    borderColor: '#170c0c92',
    borderRadius: 4,
    color: 'pink',
    backgroundColor: '#fff0f5'
  },

  button:{
    backgroundColor: 'pink',
    color: 'white',
    padding: 12,
    borderRadius:4,
    alignItems: 'center',
    width: '100%',
    marginBottom: 10
  },

  buttonText: {
    color: 'white',
    fontSize: 16
  
  },
  
  erro:{
    color: 'pink',
    marginTop: 10,
    textDecorationLine: 'underline'
  }

});

export default LoginScreen;