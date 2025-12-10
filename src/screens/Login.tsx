import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { FontType } from '../Components/Constants/fontSize';
// import LinearGradient from "react-native-linear-gradient";

export function Login() {
  return (
    // <LinearGradient
    //   colors={['#5E0380', '#450478', '#3C0475', '#390474', '#340472']}
    //   style={styles.container}
    // >
    <View style={styles.container}>
        <View>
      <View style={styles.loginContainer}>
        <View style={styles.titleContainer}>
            <Text style={styles.title}>Sitzi</Text>
        </View>
        <Text style={styles.welcomeText}>Welcome Back</Text>


        <TextInput>

        </TextInput>

        <TouchableOpacity >
            <Text style={styles.bold}>Signin with Email</Text>
            
        </TouchableOpacity>

        {/* <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#ccc"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#ccc"
          secureTextEntry
        /> */}
      </View>
    </View>
            {/* //  </LinearGradient> */}
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#340472',
  },
  loginContainer: {
    flex : 0.9,
    paddingHorizontal: 110,
     justifyContent: 'center',
    alignItems: 'center',
    // width: '96%',
    // marginVertical : '20%',
    // padding: 20,
    width: '100%',
    // height: '70%',
    // backgroundColor: 'yellow',
  },
    titleContainer:{
    // backgroundColor: 'black',
    marginTop : -280
  },
  title: {
    fontSize: FontType.titleBold5,
    textAlign: 'center',
    fontWeight: '700',
    marginLeft : -10,
    // marginTop: -280,
    color: '#B4FFC0',
  },
  welcomeText: {
    fontSize: FontType.regular,
    textAlign: 'center',
    fontWeight: '800',
    marginTop: 40,
    color: '#FFFFFF',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
    paddingHorizontal: 10,
    color: '#FFFFFF',
  },
bold:{

}
});
