import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, ScrollView, FlatList } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

const Line = ({item, onChange, index}) => (
  <View style={{flexDirection:'row', gap:8, marginBottom:8}}>
    <TextInput style={{flex:2, borderWidth:1, padding:8, borderRadius:8}} value={item.client} onChangeText={t=>onChange(index,{...item, client:t})} placeholder="Client/Project"/>
    <TextInput style={{flex:2, borderWidth:1, padding:8, borderRadius:8}} value={item.style} onChangeText={t=>onChange(index,{...item, style:t})} placeholder="Style"/>
    <TextInput style={{flex:1, borderWidth:1, padding:8, borderRadius:8}} value={String(item.qty)} onChangeText={t=>onChange(index,{...item, qty:Number(t)||0})} keyboardType="numeric" placeholder="Qty"/>
    <TextInput style={{flex:1, borderWidth:1, padding:8, borderRadius:8}} value={String(item.unit)} onChangeText={t=>onChange(index,{...item, unit:Number(t)||0})} keyboardType="numeric" placeholder="Unit"/>
  </View>
);

export default function App(){
  const [invoice, setInvoice] = useState({
    invoiceId: '#1',
    date: new Date().toISOString().slice(0,10),
    currency: 'USD',
    tax: 0,
    lines: [{client:'', style:'', qty:1, unit:0}],
    from: { name:'embro', tagline:'Digitize Your Creativity', email:'', paypal:'', address:[] },
    billTo: { name:'', attention:'', email:'', address:[] }
  });

  const recalc = (d=invoice)=>{
    const sub = d.lines.reduce((s,l)=> s + (Number(l.qty)*Number(l.unit)||0), 0);
    const total = sub + Number(d.tax||0);
    return {...d, subTotal: sub, total};
  };

  const setLines = (i, v)=>{
    const copy = {...invoice, lines: invoice.lines.map((l,idx)=> idx===i ? v : l)};
    setInvoice(recalc(copy));
  };

  const addLine = ()=> setInvoice(recalc({...invoice, lines:[...invoice.lines, {client:'', style:'', qty:1, unit:0}]}));

  const html = () => {
    const rows = invoice.lines.map(l=>`
      <tr><td>${l.client||''}</td><td>${l.style||''}</td>
      <td>${l.qty||0}</td><td>${invoice.currency} ${(l.unit||0).toFixed(2)}</td>
      <td>${invoice.currency} ${(l.qty*l.unit||0).toFixed(2)}</td></tr>`).join('');
    return `
    <html><body>
      <h2>${invoice.from.name}</h2>
      <p>${invoice.from.tagline||''}</p>
      <div style="display:flex;justify-content:space-between">
        <div>
          <strong>From</strong><br/>
          ${invoice.from.email||''}<br/>
          ${invoice.from.paypal||''}<br/>
          ${(invoice.from.address||[]).join('<br/>')}
        </div>
        <div>
          <strong>Invoice ID:</strong> ${invoice.invoiceId}<br/>
          <strong>Date:</strong> ${invoice.date}
        </div>
      </div>
      <h3>Bill To</h3>
      <div>${invoice.billTo.name||''} ${invoice.billTo.attention?('ATTN - '+invoice.billTo.attention):''}<br/>
      ${(invoice.billTo.address||[]).join('<br/>')}<br/>${invoice.billTo.email||''}</div>
      <table style="width:100%;border-collapse:collapse;margin-top:16px">
        <thead><tr><th align="left">Client/Project</th><th align="left">Style</th><th align="left">Qty</th><th align="left">Unit</th><th align="left">Amount</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div style="margin-top:16px;text-align:right">
        Sub Total: ${invoice.currency} ${(invoice.subTotal||0).toFixed(2)}<br/>
        Tax: ${invoice.currency} ${(invoice.tax||0).toFixed(2)}<br/>
        <strong>Total: ${invoice.currency} ${(invoice.total||0).toFixed(2)}</strong>
      </div>
    </body></html>`;
  };

  const onPrint = async ()=>{
    const { uri } = await Print.printToFileAsync({ html: html() });
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri);
    }
  };

  return (
    <SafeAreaView style={{flex:1, padding:16}}>
      <ScrollView>
        <Text style={{fontSize:24, fontWeight:'600', marginBottom:8}}>Invoice Prototype (iOS)</Text>
        <Text>Invoice ID</Text>
        <TextInput style={{borderWidth:1, padding:8, borderRadius:8, marginBottom:8}} value={invoice.invoiceId} onChangeText={t=>setInvoice({...invoice, invoiceId:t})} />
        <Text>Date</Text>
        <TextInput style={{borderWidth:1, padding:8, borderRadius:8, marginBottom:8}} value={invoice.date} onChangeText={t=>setInvoice({...invoice, date:t})} />
        <Text>Currency</Text>
        <TextInput style={{borderWidth:1, padding:8, borderRadius:8, marginBottom:8}} value={invoice.currency} onChangeText={t=>setInvoice({...invoice, currency:t})} />

        <Text style={{marginTop:12, fontWeight:'600'}}>Line Items</Text>
        <FlatList
          data={invoice.lines}
          keyExtractor={(_,i)=>String(i)}
          renderItem={({item,index})=> <Line item={item} index={index} onChange={setLines}/>}
        />
        <View style={{height:8}} />
        <Button title="Add Line" onPress={addLine} />

        <Text style={{marginTop:12}}>Tax</Text>
        <TextInput style={{borderWidth:1, padding:8, borderRadius:8, marginBottom:8}} value={String(invoice.tax)} onChangeText={t=>setInvoice(recalc({...invoice, tax: Number(t)||0}))} keyboardType="numeric" />

        <Text>SubTotal: {(invoice.subTotal||0).toFixed(2)} | Total: {(invoice.total||0).toFixed(2)}</Text>
        <View style={{height:12}} />
        <Button title="Export / Share PDF" onPress={onPrint} />
      </ScrollView>
    </SafeAreaView>
  );
}
