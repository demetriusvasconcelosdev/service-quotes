import React, { useState, useEffect, useRef } from "react";
import {
  Text,
  View,
  ScrollView,
  TextInput,
  Button,
  Alert,
  Animated,
  Linking,
  Pressable,
  Image,
} from "react-native";
import { useList } from "../infrastructure/storage";

const parse = (s: string) => Math.round(100 * Number(s.replace(",", ".")));
const cash = (cents: number) => "R$ " + (cents / 100).toFixed(2);
import { Title, Card, Field, Action } from "./components";
import { quoteTotal } from "../domain/quotes";
export default function App() {
  const [items, set] = useList<{
    name: string;
    qty: number;
    unit: number;
    discount: number;
    status: string;
  }>();
  const [name, write] = useState(""),
    [qty, quantity] = useState("1"),
    [value, price] = useState(""),
    [off, discount] = useState("0");

  return (
    <ScrollView
      style={{ backgroundColor: "#ecf3f0" }}
      contentContainerStyle={{ padding: 22, paddingVertical: 68, gap: 14 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={{ fontSize: 34, fontWeight: "900", color: "#215842" }}>
        Orçamentos
      </Text>
      <Field value={name} onChangeText={write} placeholder="Serviço" />
      <Field value={qty} onChangeText={quantity} placeholder="Quantidade" />
      <Field value={value} onChangeText={price} placeholder="Preço unitário" />
      <Field value={off} onChangeText={discount} placeholder="Desconto %" />
      <Action
        title="Novo orçamento"
        onPress={() => {
          if (
            name &&
            Number.isInteger(+qty) &&
            +qty > 0 &&
            parse(value) > 0 &&
            +off >= 0 &&
            +off <= 100
          ) {
            set([
              ...items,
              {
                name,
                unit: parse(value),
                qty: +qty,
                discount: +off,
                status: "Rascunho",
              },
            ]);
            write("");
          }
        }}
      />
      {items.map((x, i) => (
        <Card key={i}>
          <Title>
            {x.name} • {cash(quoteTotal(x))}
          </Title>
          <Text>
            {x.qty} × {cash(x.unit)} · {x.status}
          </Text>
          {["Enviado", "Aprovado", "Recusado"].map((status) => (
            <Action
              key={status}
              title={status}
              onPress={() =>
                set(items.map((y) => (y === x ? { ...x, status } : y)))
              }
            />
          ))}
        </Card>
      ))}
    </ScrollView>
  );
}
