import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar
} from 'react-native';

export default function App() {
  const [name, setName] = useState('Larissa Santos');

  const handleSaveProfile = () => {
    if (name.trim() === '') {
      alert('Por favor, insira um nome');
      return;
    }

    alert('Perfil salvo: ' + name.trim());
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
      <View style={styles.content}>
        
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=250&h=250&auto=format&fit=crop' }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        <View style={styles.inputContainer}>
          <View style={styles.inputLabelContainer}>
            <Text style={styles.inputLabel}>Nome Completo</Text>
          </View>
          <View style={styles.inputBox}>
            <TextInput
              style={styles.textInput}
              value={name}
              onChangeText={setName}
              placeholderTextColor="#999"
            />
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSaveProfile} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Salvar Perfil</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    width: '100%',
  },
  imageWrapper: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 75,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 30,
    position: 'relative',
  },
  inputLabelContainer: {
    position: 'absolute',
    top: -10,
    left: 20,
    zIndex: 1,
    paddingHorizontal: 8,
    backgroundColor: '#F8F9FA', 
  },
  inputLabel: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  inputBox: {
    width: '100%',
    height: 60,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#1E293B',
    paddingHorizontal: 15,
  },
  button: {
    width: '100%',
    height: 56,
    backgroundColor: '#10B981', 
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  }
});