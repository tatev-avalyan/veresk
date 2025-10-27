import { IEventBlockData } from "@/@types/api/common"
import { useStore } from "vuex"

export function useCommon() {
  const store = useStore()

  // FETCH DATA ----------------------------------------------------------------

  const fetchEventBlockData = (htmlAsPlaintText = <boolean>false): Promise<IEventBlockData> => {
    return store.dispatch('common/fetchEventBlockData', htmlAsPlaintText)
      .then((response) => response)
  }

  return {
    fetchEventBlockData
  }
}