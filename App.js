import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { styles } from './styles';

export default function App() {
  const [n1, setN1] = useState('');
  const [n2, setN2] = useState('');
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState('');

  // Valida números inteiros/decimais com . ou , e opcionalmente negativos
  const isValidNumber = (s) => /^-?\d+(?:[.,]\d+)?$/.test(String(s).trim());
  const parseLocaleNumber = (s) =>
    parseFloat(String(s).trim().replace(',', '.'));

  const numerosValidos = useMemo(
    () => isValidNumber(n1) && isValidNumber(n2),
    [n1, n2]
  );

  const somar = () => {
    if (!numerosValidos) {
      setErro('Informe números válidos (use vírgula ou ponto).');
      setResultado(null);
      return;
    }
    const soma = parseLocaleNumber(n1) + parseLocaleNumber(n2);
    setResultado(Object.is(soma, -0) ? 0 : soma); // evita -0
    setErro('');
  };

  const limpar = () => {
    setN1('');
    setN2('');
    setResultado(null);
    setErro('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: 'padding', android: undefined })}
        style={styles.container}
      >
        <Text style={styles.title}>Calculadora de Soma</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Número 1</Text>
          <TextInput
            value={n1}
            onChangeText={setN1}
            placeholder="Digite o primeiro número"
            keyboardType="numeric"
            returnKeyType="next"
            style={[
              styles.input,
              !n1 || isValidNumber(n1) ? null : styles.inputError,
            ]}
          />

          <Text style={styles.label}>Número 2</Text>
          <TextInput
            value={n2}
            onChangeText={setN2}
            placeholder="Digite o segundo número"
            keyboardType="numeric"
            returnKeyType="done"
            style={[
              styles.input,
              !n2 || isValidNumber(n2) ? null : styles.inputError,
            ]}
          />

          {!!erro && <Text style={styles.errorText}>{erro}</Text>}

          <View style={styles.row}>
            <Pressable
              onPress={somar}
              disabled={!numerosValidos}
              style={({ pressed }) => [
                styles.buttonPrimary,
                !numerosValidos && styles.buttonDisabled,
                pressed && numerosValidos && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonPrimaryText}>Somar</Text>
            </Pressable>

            <Pressable
              onPress={limpar}
              style={({ pressed }) => [
                styles.buttonSecondary,
                pressed && styles.buttonSecondaryPressed,
              ]}
            >
              <Text style={styles.buttonSecondaryText}>Limpar</Text>
            </Pressable>
          </View>

          <View style={styles.resultBox}>
            <Text style={styles.resultLabel}>Resultado</Text>
            <Text style={styles.resultValue}>
              {resultado === null ? '—' : String(resultado)}
            </Text>
          </View>
        </View>

        <Text style={styles.hint}>
          Dica: use vírgula ou ponto como separador decimal.
        </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
