import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, SafeAreaView, ScrollView, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TYPES = ['Oração', 'Versículo', 'Reflexão'];
const MAX_CHARS = 500;

const PLACEHOLDERS = {
  Oração: 'Compartilhe sua oração...',
  Versículo: 'Compartilhe um versículo...',
  Reflexão: 'Compartilhe sua reflexão...',
};

export default function CreateScreen() {
  const [type, setType]     = useState('Oração');
  const [text, setText]     = useState('');

  const handlePublish = () => {
    if (!text.trim()) {
      Alert.alert('Atenção', 'Escreva algo antes de publicar.');
      return;
    }
    Alert.alert('Publicado!', 'Sua publicação foi compartilhada. 🙏');
    setText('');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.title}>Nova Publicação</Text>
        <TouchableOpacity style={styles.publishBtn} onPress={handlePublish}>
          <Text style={styles.publishBtnText}>Publicar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* Tipo */}
        <Text style={styles.label}>Tipo de Publicação</Text>
        <View style={styles.typeRow}>
          {TYPES.map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.typeBtn, type === t && styles.typeBtnActive]}
              onPress={() => setType(t)}
            >
              <Text style={[styles.typeBtnText, type === t && styles.typeBtnTextActive]}>
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Textarea */}
        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            placeholder={PLACEHOLDERS[type]}
            placeholderTextColor="#9CA3AF"
            multiline
            maxLength={MAX_CHARS}
            value={text}
            onChangeText={setText}
            textAlignVertical="top"
          />
          <Text style={styles.charCount}>{text.length} / {MAX_CHARS} caracteres</Text>
        </View>

        {/* Adicionar Imagem */}
        <TouchableOpacity style={styles.actionRow}>
          <Ionicons name="image-outline" size={20} color="#6B7280" />
          <Text style={styles.actionRowText}>Adicionar Imagem</Text>
        </TouchableOpacity>

        {/* Adicionar Referência Bíblica */}
        <TouchableOpacity style={styles.actionRow}>
          <Ionicons name="book-outline" size={20} color="#6B7280" />
          <Text style={styles.actionRowText}>Adicionar Referência Bíblica</Text>
        </TouchableOpacity>

        {/* Dicas */}
        <View style={styles.tipsBox}>
          <Text style={styles.tipsTitle}>💡 Dicas:</Text>
          <Text style={styles.tipItem}>• Seja autêntico e respeitoso</Text>
          <Text style={styles.tipItem}>• Compartilhe com amor e compaixão</Text>
          <Text style={styles.tipItem}>• Inspire outros com suas palavras</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F2937',
  },
  publishBtn: {
    backgroundColor: '#2563EB',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 7,
  },
  publishBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  body: {
    flex: 1,
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 10,
  },
  typeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  typeBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    paddingVertical: 8,
    alignItems: 'center',
  },
  typeBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  typeBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  typeBtnTextActive: {
    color: '#FFFFFF',
  },
  textAreaContainer: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    padding: 12,
    minHeight: 160,
    marginBottom: 12,
  },
  textArea: {
    fontSize: 14,
    color: '#1F2937',
    flex: 1,
    minHeight: 120,
  },
  charCount: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'right',
    marginTop: 6,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  actionRowText: {
    fontSize: 14,
    color: '#4B5563',
    fontWeight: '500',
  },
  tipsBox: {
    backgroundColor: '#EFF6FF',
    borderRadius: 10,
    padding: 14,
    marginTop: 4,
    marginBottom: 24,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1D4ED8',
    marginBottom: 6,
  },
  tipItem: {
    fontSize: 13,
    color: '#2563EB',
    marginTop: 3,
    lineHeight: 20,
  },
});
