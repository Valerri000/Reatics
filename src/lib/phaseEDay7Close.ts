import { phaseEDay7Check } from '@/lib/phaseEDay7'

export function phaseEDay7Close() {
  const check = phaseEDay7Check()
  return {
    editor: check.editorPublish && check.editorRedirect,
    seeker: check.seekerSearch && check.seekerFilter && check.seekerSave && check.seekerAlert,
    broker: check.brokerCard && check.brokerList && check.brokerUrl && check.brokerHide === false,
    redirects: check.redirectCount && check.redirectList === false,
    frames: check.frames && check.corrections,
    open: check.open,
  }
}
