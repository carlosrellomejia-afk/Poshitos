import { Ionicons } from '@expo/vector-icons';
import * as LocalAuthentication from 'expo-local-authentication';
import React, { useEffect, useState } from 'react';
import { Alert, Switch, Text, View } from 'react-native';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { ChipSelector } from '../../src/components/ChipSelector';
import { DateField } from '../../src/components/DateField';
import { Screen } from '../../src/components/Screen';
import { SectionHeader } from '../../src/components/SectionHeader';
import { TextField } from '../../src/components/TextField';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LOCK_KEY = 'poshitos.app-lock';

export default function SettingsScreen() {
  const { colors, preference, setPreference } = useTheme();
  const { data, updateCoupleInfo, resetData } = useData();
  const [nameA, setNameA] = useState(data.coupleInfo.nameA);
  const [nameB, setNameB] = useState(data.coupleInfo.nameB);
  const [relationshipStart, setRelationshipStart] = useState(data.coupleInfo.relationshipStart);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [lockEnabled, setLockEnabled] = useState(false);

  useEffect(() => {
    LocalAuthentication.hasHardwareAsync().then(setBiometricAvailable);
    AsyncStorage.getItem(LOCK_KEY).then((v) => setLockEnabled(v === 'true'));
  }, []);

  const toggleLock = async (value: boolean) => {
    if (value) {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Confirma tu identidad para activar el bloqueo',
      });
      if (!result.success) return;
    }
    setLockEnabled(value);
    AsyncStorage.setItem(LOCK_KEY, value ? 'true' : 'false');
  };

  const saveCoupleInfo = () => {
    updateCoupleInfo({ nameA: nameA.trim() || 'A', nameB: nameB.trim() || 'B', relationshipStart });
    Alert.alert('Guardado', 'Su información fue actualizada.');
  };

  const confirmReset = () => {
    Alert.alert(
      'Restablecer datos',
      'Esto borrará los cambios locales y volverá a los datos de ejemplo. ¿Continuar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Restablecer', style: 'destructive', onPress: resetData },
      ]
    );
  };

  return (
    <Screen edges={['top']}>
      <BackHeader title="Ajustes" />

      <Card style={{ marginBottom: spacing.lg }}>
        <SectionHeader title="Su pareja" />
        <TextField label="Nombre A" value={nameA} onChangeText={setNameA} />
        <TextField label="Nombre B" value={nameB} onChangeText={setNameB} />
        <DateField label="Juntos desde" value={relationshipStart} onChange={setRelationshipStart} />
        <View style={{ marginTop: spacing.xs }}>
          <Text
            onPress={saveCoupleInfo}
            style={{
              color: colors.accent,
              fontFamily: 'Manrope_700Bold',
              fontSize: 15,
              textAlign: 'center',
              backgroundColor: colors.accentSoft,
              paddingVertical: spacing.sm,
              borderRadius: 14,
              overflow: 'hidden',
            }}
          >
            Guardar cambios
          </Text>
        </View>
      </Card>

      <Card style={{ marginBottom: spacing.lg }}>
        <SectionHeader title="Apariencia" />
        <ChipSelector
          value={preference}
          onChange={setPreference}
          options={[
            { value: 'system', label: 'Automático' },
            { value: 'light', label: 'Claro' },
            { value: 'dark', label: 'Oscuro' },
          ]}
        />
      </Card>

      <Card style={{ marginBottom: spacing.lg }}>
        <SectionHeader title="Seguridad" />
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flex: 1, marginRight: spacing.sm }}>
            <Text style={[type.bodyMedium, { color: colors.textPrimary }]}>Bloqueo con Face ID / huella</Text>
            <Text style={[type.caption, { color: colors.textTertiary, marginTop: 2 }]}>
              {biometricAvailable ? 'Disponible en este dispositivo' : 'No disponible en este dispositivo'}
            </Text>
          </View>
          <Switch
            value={lockEnabled}
            onValueChange={toggleLock}
            disabled={!biometricAvailable}
            trackColor={{ false: colors.border, true: colors.accent }}
            thumbColor="#fff"
          />
        </View>
      </Card>

      <Card style={{ marginBottom: spacing.lg }}>
        <SectionHeader title="Recuerdos" />
        <Text
          onPress={() => Alert.alert('Próximamente', 'La exportación en PDF estará disponible en una futura actualización.')}
          style={[type.bodyMedium, { color: colors.textPrimary, paddingVertical: spacing.xs }]}
        >
          <Ionicons name="document-outline" size={16} /> Exportar recuerdos en PDF
        </Text>
        <Text
          onPress={() => Alert.alert('Próximamente', 'Compartir por enlace privado estará disponible en una futura actualización.')}
          style={[type.bodyMedium, { color: colors.textPrimary, paddingVertical: spacing.xs }]}
        >
          <Ionicons name="link-outline" size={16} /> Compartir recuerdos con un enlace privado
        </Text>
      </Card>

      <Card style={{ marginBottom: spacing.xxxl }}>
        <SectionHeader title="Datos" />
        <Text
          onPress={confirmReset}
          style={[type.bodyMedium, { color: colors.accent, paddingVertical: spacing.xs }]}
        >
          <Ionicons name="refresh-outline" size={16} /> Restablecer a datos de ejemplo
        </Text>
        <Text style={[type.caption, { color: colors.textTertiary, marginTop: spacing.sm }]}>
          Poshitos v1.0 · Sus datos se guardan localmente en este dispositivo. La sincronización en la nube y
          el cifrado de extremo a extremo llegarán en una futura actualización.
        </Text>
      </Card>
    </Screen>
  );
}
