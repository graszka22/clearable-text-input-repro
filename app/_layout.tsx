import * as React from "react";
import { useCallback, useState } from "react";
import { Button, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ClearableTextInput from "./clearable-text-input.react";

function blockCPU(ms = 100) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    // Busy loop doing nothing
  }
  console.log(`Blocked CPU for ~${ms}ms`);
}

export default function App() {
  const [text, setText] = useState("");

  const textInputRef = React.useRef();
  const selectableTextInputRef = React.useRef();

  const setTextInputRef = React.useCallback((ref) => {
    textInputRef.current = ref;
  }, []);

  const onPress = useCallback(async () => {
    console.log("on press");
    let newText = await selectableTextInputRef.current.getValueAndReset();
    console.log("new text: ", newText);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={{ flexDirection: "row" }}>
          <ClearableTextInput
            value={text}
            onChangeText={setText}
            style={styles.textInput}
            textInputRef={setTextInputRef}
            ref={selectableTextInputRef}
          />
          <Button title="press me" onPress={onPress} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#6e878eff",
    padding: 20,
  },
  textInput: {
    backgroundColor: "white",
    padding: 20,
  },
});
