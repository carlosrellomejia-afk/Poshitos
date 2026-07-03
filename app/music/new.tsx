import React, { useState } from 'react';
import { router } from 'expo-router';
import { ModalHeader } from '../../src/components/ModalHeader';
import { Screen } from '../../src/components/Screen';
import { TextField } from '../../src/components/TextField';
import { useData } from '../../src/store/DataStore';

export default function NewSong() {
  const { addSong } = useData();
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');
  const [link, setLink] = useState('');

  const save = () => {
    if (!title.trim() || !artist.trim()) return;
    addSong({
      title: title.trim(),
      artist: artist.trim(),
      reason: reason.trim(),
      note: note.trim() || undefined,
      link: link.trim() || undefined,
      date: new Date(),
    });
    router.back();
  };

  return (
    <Screen edges={['top']}>
      <ModalHeader title="Nueva canción" onSave={save} saveDisabled={!title.trim() || !artist.trim()} />

      <TextField label="Canción" placeholder="Título" value={title} onChangeText={setTitle} />
      <TextField label="Artista" placeholder="Nombre del artista" value={artist} onChangeText={setArtist} />
      <TextField label="Motivo" placeholder="¿Por qué es especial?" value={reason} onChangeText={setReason} />
      <TextField label="Nota (opcional)" placeholder="Algo más que quieran recordar" value={note} onChangeText={setNote} />
      <TextField
        label="Enlace a Spotify o Apple Music (opcional)"
        placeholder="https://..."
        value={link}
        onChangeText={setLink}
        autoCapitalize="none"
        keyboardType="url"
      />
    </Screen>
  );
}
