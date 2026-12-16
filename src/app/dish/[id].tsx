import { useState } from 'react';
import { Image, Text, View, StyleSheet } from 'react-native';
import { useLocalSearchParams,useRouter } from 'expo-router';
import { Screen, Button, Money } from '../../components/ui';
import { Quantity } from '../../components/quantity';
import { getMenuItem } from '../../lib/menu';
import { photos } from '../../lib/menu-photos';
import { colors } from '../../lib/theme';
export default function Dish(){
 const {id}=useLocalSearchParams<{id:string}>(); const router=useRouter();
 const item=getMenuItem(id||''); const [qty,setQty]=useState(1);
 if(!item)return <Screen back title="Dish not found"><Button label="View menu" onPress={()=>router.replace('/menu')}/></Screen>;
 return <Screen back title={item.name} subtitle={item.category+' · '+item.prepTime+' min preparation'}>
  <Image source={photos[item.id]} style={s.image} resizeMode="cover"/>
  <Money amount={item.price}/>
  <Text style={s.description}>{item.description}</Text>
  <View style={s.row}><Text style={s.label}>Quantity</Text><Quantity value={qty} onChange={setQty}/></View>
  <Button label="Book a table to pre-order" onPress={()=>router.push('/book-table')}/>
 </Screen>;
}
const s=StyleSheet.create({image:{height:270,width:'100%',borderRadius:18},description:{fontSize:18,lineHeight:26,color:colors.text},row:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginVertical:8},label:{fontSize:19,fontWeight:'700',color:colors.green}});
