import React, { useState, useEffect } from "react";
import {
View,
Text,
FlatList,
StyleSheet,
TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Bra = {
braName: string;
braPrice: string;
braDetail: string;
};

export default function BraListScreen() {
const [allBra, setAllBra] = useState<Bra[]>([]);

useEffect(() => {
loadBra();
}, [allBra]);

async function loadBra() {
const data = await AsyncStorage.getItem("bra");
if (data) {
setAllBra(JSON.parse(data));
}
}

async function removeBra(index: number) {
const newBra = allBra.filter((_, i) => i !== index);
setAllBra(newBra);
await AsyncStorage.setItem("bra", JSON.stringify(newBra));
}

return (
<View style={styles.container}>
<Text style={styles.headerTitle}>รายการเดินรถโดยสาร</Text>

<FlatList
data={allBra}
keyExtractor={(_, i) => i.toString()}
showsVerticalScrollIndicator={false}
renderItem={({ item, index }) => (
<View style={styles.card}>
<View style={styles.topRow}>
<Text style={styles.name}>{item.braName}</Text>


<Text style={styles.price}>Time {item.braPrice}</Text>
</View>


<Text style={styles.desc}>{item.braDetail}</Text>

<TouchableOpacity
style={styles.deleteBtn}
onPress={() => removeBra(index)}
>
<View style={styles.priceBadge}><Text style={styles.deleteText}>ลบรายการ</Text></View>

</TouchableOpacity>
</View>
)}
ListEmptyComponent={
<View style={styles.emptyBox}>
<Text style={styles.emptyText}>
ยังไม่มีรายการ
</Text>
</View>
}
/>
</View>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: "#eceff1",
padding: 50,
},

headerTitle: {
fontSize: 28,
fontWeight: "800",
color: "#263238",
marginBottom: 20,
textAlign: "center",
},

card: {
backgroundColor: "#e0f2f1",
padding: 20,
borderRadius: 22,
marginBottom: 16,

shadowColor: "#F48FB1",
shadowOpacity: 0.35,
shadowRadius: 16,
shadowOffset: { width: 0, height: 8 },
elevation: 8,

borderWidth: 3,
borderColor: "#00695c",
},

topRow: {
flexDirection: "row",
justifyContent: "space-between",
alignItems: "center",
},

name: {
fontSize: 20,
fontWeight: "800",
color: "#000000",
flex: 1,
paddingRight: 10,
},

priceBadge: {
backgroundColor: "#004d40",
paddingHorizontal: 14,
paddingVertical: 6,
borderRadius: 20,

shadowColor: "#F06292",
shadowOpacity: 0.4,
shadowRadius: 8,
elevation: 4,
},

price: {
fontSize: 20,
fontWeight: "800",
color: "#000000",
},

desc: {
marginTop: 10,
fontSize: 20,
color: "#000000",
lineHeight: 20,
},

deleteBtn: {
alignSelf: "flex-end",
marginTop: 14,
paddingHorizontal: 14,
paddingVertical: 6,
},

deleteText: {
color: "#FFFFFF",
fontWeight: "700",
fontSize: 14,
},

emptyBox: {
marginTop: 100,
alignItems: "center",
},

emptyText: {
fontSize: 16,
color: "#263238",
fontWeight: "600",
},
});