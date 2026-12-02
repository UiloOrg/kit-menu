import type { Props as UMenuProps, Emits as UMenuEmits } from './UMenu.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UMenu?: UiloComponentDefault<UMenuProps, UMenuEmits, object>;
  }
}
