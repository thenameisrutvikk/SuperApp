import React from 'react';
import { View, TextInput } from 'react-native';

export default function SearchBar({ value, onChange }: { value: string; onChange: (v:string)=>void }){
  return (
    <View style={{ padding: 8 }}>
      <TextInput value={value} onChangeText={onChange} placeholder="Search tasks..." style={{ backgroundColor:'#fff', padding:8, borderRadius:6 }} />
    </View>
  );
}
