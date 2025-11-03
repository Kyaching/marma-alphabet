import { useAudioPlayer } from "expo-audio";
import { AUDIO } from "../constants/audio";

export default function useMarmaAudio() {
  const kagri = useAudioPlayer(AUDIO.kagri);
  return { kagri };
}
