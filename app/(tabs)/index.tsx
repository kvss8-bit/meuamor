import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";

export default function HomeScreen() {
  const [price, setPrice] = useState<number | null>(null);
  const [change, setChange] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const getBitcoinPrice = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl&include_24hr_change=true"
      );

      const data = await response.json();

      setPrice(data.bitcoin.brl);
      setChange(data.bitcoin.brl_24h_change);
    } catch (error) {
      console.log("Erro:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBitcoinPrice();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bitcoin Tracker</Text>

      {loading && <ActivityIndicator size="large" color="#f2a900" />}

      {price !== null && change !== null && !loading && (
        <>
          <Text style={styles.price}>
            R$ {price.toLocaleString("pt-BR")}
          </Text>

          <Text
            style={[
              styles.change,
              { color: change >= 0 ? "#00ff88" : "#ff4d4d" },
            ]}
          >
            {change.toFixed(2)}%
          </Text>
        </>
      )}

      <TouchableOpacity style={styles.button} onPress={getBitcoinPrice}>
        <Text style={styles.buttonText}>Atualizar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
  },
  title: {
    fontSize: 28,
    color: "#f2a900",
    marginBottom: 30,
    fontWeight: "bold",
  },
  price: {
    fontSize: 36,
    color: "#ffffff",
    fontWeight: "bold",
  },
  change: {
    fontSize: 20,
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#f2a900",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
  },
});