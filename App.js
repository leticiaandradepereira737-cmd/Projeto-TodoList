import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [tarefas, setTarefas] = useState([
    { id: '1', nome: 'Estudar React Native' },
    { id: '2', nome: 'Organizar os arquivos ' },
    { id: '3', nome: 'Revisar JavaScript' },
  ]);

  const [editandoId, setEditandoId] = useState(null);
  const [erro, setErro] = useState('');

  function adicionar() {
    if (nome.trim() === '') {
      setErro('Digite o nome da tarefa.');
      return;
    }

    const existe = terafas.some(
      (item) => item.id !== editandoId && 
      item.nome.toLowerCase() === nome.trim().toLocaleLowerCase()
    );

    if (editandoId !== null) {
      const novaLista = tarefas.map((item) => {
        if (item.id === editandoId) {
          return { ...item, nome: nome.trim() };
        }
        return item;
      });

      setTarefas(novaLista);
      console.log('Tarefa atualizada:', novaLista);
    } else {
      const novaTarefa = {
        id: String(Date.now()),
        nome: nome.trim(),
      };

      const novaLista = [...tarefas, novaTarefa];
      setTarefas(novaLista);
      console.log('Tarefa adicionada:', );
    }

    setNome('');
    setEditandoId(null);
    setErro('');
  }

  function iniciarEdicao(id) {
    const tarefa = tarefa.find((item) => item.id === id);

    if (tarefa) {
      setEditandoId(tarefa.id);
      setNome(tarefa.nome);
      setErro('');
    }
  }

  function cancelarEdicao() {
    setEditandoId(null);
    setNome('');
    setErro('');
  }

  function excluir(id) {
    const novaLista = tarefas.filter((item) => item.id !== id);
    setTarefas(novaLista);
    console.log('Tarefa excluída:', novaLista);

    if (editandoId === id) {
      cancelarEdicao();
    }
  }
  return (
    <View style={styles.container}>
      <StatusBar style="ligth" />
      <Text style={styles.titulo}>Todo List</Text>
      <Text style={styles.subtitulo}>Minhas tarefas</Text>

      <TextInput 
      style={styles.campo}
      placeholder='Digite uma tarefa'
      placeholderTextColor="#94a3b8"
      value={nome}
      onChangeText={(texto) => {
        setNome(texto);
        setErro('');
      }} 
      />

      <Pressable style={styles.botao} onPress={adicionar}>
        <Text style={styles.textoBotao}>
          {editandoId === null ? 'Adicionar' : 'Salvar alteração'}
        </Text>
      </Pressable>

      {editandoId !== null && (
        <Pressable style={styles.cancelar} onPress={cancelarEdicao}>
          <Text style={styles.textoBotao}>Cancelar edição</Text>
        </Pressable>
      )}

      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps='handled'
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhuma tarefa cadastrada.</Text>
        }
        renderItem={({item}) => (
          <View style={styles.item}>
            <Text style={styles.nomeTarefa}>{item.nome}</Text>
            <Pressable
              style={styles.editar}
              onPress={() => iniciarEdicao(item.id)}
            >
              <Text style={styles.textoAcao}>Editar</Text>
            </Pressable>
            <Pressable 
            style={styles.excluir} 
            onPress={() => excluir(item.id)}
            >
              <Text style={styles.textoAcao}>Excluir</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 24,
  },

  titulo: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  subtitulo: {
    color: '#94a3b8',
    fontSize: 16,
    marginBottom: 20,
  },

  campo: {
    backgroundColor: '#1e293b',
    color: '#fff',
    fontSize: 16,
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },

  botao: {
    backgroundColor: '#0f766e', 
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },

  textoBotao: {
    color: '#fff', 
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },

  cancelar: {
    backgroundColor: '#475569', 
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },

  erro: {
    color: '#fca5a5',
    marginBottom: 12,
    fontSize: 14,
  },

  nomeTarefa: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },

  editar: {
    backgroundColor: '#854d0e',
    padding: 10, 
    borderRadius: 8,
  },

  excluir: {
    backgroundColor: '#991b1b',
    padding: 10,
    borderRadius: 8,
  },

  textoAcao: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },

  vazio: {
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 24,
  },
});
