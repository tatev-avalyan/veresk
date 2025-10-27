<template>
  <div
    class="chat__help-tree"
  >
    <template v-if="showSupportHelpTree">
      <sm-button
        v-if="selectedSupportHelpNodes.length"
        type="primary"
        class="chat__help-bth"
        @click="handleClearSelectedSupportHelpNodes(true)"
      >
        <SmIcon name="ArrowLeft" />
        {{ t('go_back') }}
      </sm-button>
      <sm-button
        v-for="(helpNode, index) in currentSupportHelpTree" 
        :key="index"
        type="primary"
        class="chat__help-bth"
        @click="handleSelectSupportHelpNode(index)"
      >    
        {{ helpNode.Name }}
      </sm-button>
      <template v-if="isSupportHelpTreeButtons">
        <sm-button
          type="primary"
          class="chat__help-bth"
          @click="handleCallOperator"
        >     
          {{ t('call_operator') }}
        </sm-button>
        <sm-button
          type="primary"
          class="chat__help-bth"
          @click="handleEndHelp"
        >     
          {{ t('end_help') }}
        </sm-button>
      </template>
    </template>    
    <sm-button
      v-else
      type="primary"
      class="chat__help-bth"
      @click="handleStartChangeSupportHelpTreeProcces"
    >     
      {{ t('another_question') }}
    </sm-button>
  </div>
</template>

<i18n src="@/components/common/SmChat/messages.json"></i18n>

<script lang="ts" setup>
// Modules
import { onMounted, watch, ref, computed, defineEmits, inject } from 'vue';
import { useStore } from 'vuex';
import { cloneDeep } from 'lodash';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
// Components
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'
// Types
import { ISupportHelpTreeItem } from "@/@types/api/techSupport";
import { IMessage } from '@/@types/chat';

// [START] Declare
interface ICurrentSupportHelpTreeItem extends ISupportHelpTreeItem {
  Added?: string;
}
// [END] Declare

// [START] Composables
const router = useRouter()
const store = useStore();
const { t } = useI18n();
const $dayjs: any = inject('dayjs')
// [END] Composables

// [START] Emits
const emits = defineEmits<{
  (e: 'sendMessage', value?: string): void;
  (e: 'updateHelpTree', value: IMessage[]): void;
}>();
// [END] Emits

// [START] Data
const supportHelpTree = ref<ISupportHelpTreeItem[]>([]);
const currentSupportHelpTree = ref<ISupportHelpTreeItem[]>([]);
const selectedSupportHelpNodeNames = ref<string[]>([]);
const selectedSupportHelpNodes = ref<ICurrentSupportHelpTreeItem[]>([]);
const selectedNodeIsConclusion = ref<boolean>(false);
const changeSupportHelpTreeProcces = ref<boolean>(false);
// [END] Data

// [START] Computed
const shouldStartNewIssue = computed((): boolean => store.state.techSupport.shouldStartNewIssue);
const showSupportHelpTree = computed((): boolean => shouldStartNewIssue.value || changeSupportHelpTreeProcces.value);
const isSupportHelpTreeButtons = computed((): boolean => !currentSupportHelpTree.value.length || selectedNodeIsConclusion.value)

// const supportHelpTreeMessages = computed((): IMessage[] => {
//   const selectedSupportHelpNodesList: ICurrentSupportHelpTreeItem[] = selectedSupportHelpNodes.value;
//   let messages: IMessage[] = [];

//   for (let i = 0; i < selectedSupportHelpNodesList.length; i++) {
//     const currentSupportTreeNode: ICurrentSupportHelpTreeItem = selectedSupportHelpNodesList[i];

//     const currentMessage: IMessage = {
//       date: currentSupportTreeNode.Added,
//       text: currentSupportTreeNode.Name,
//       isUser: true,
//       fileId: -1
//     }
//     messages.push(currentMessage);
    
//     if (currentSupportTreeNode.Conclusion) {
//       const currentConclusionMessage: IMessage = {
//         date: currentSupportTreeNode.Added,
//         text: currentSupportTreeNode.Conclusion,
//         isUser: false,
//         fileId: -1
//       }
//       messages.push(currentConclusionMessage);
//     }
//   }

//   return messages;
// });
const supportHelpTreeMessages = computed((): IMessage[] => {
  return selectedSupportHelpNodes.value.flatMap((node: ICurrentSupportHelpTreeItem) => {
    const messages: IMessage[] = [{
      date: node.Added,
      text: node.Name,
      isUser: true,
      fileId: -1
    }];

    if (node.Conclusion) {
      messages.push({
        date: node.Added,
        text: node.Conclusion,
        isUser: false,
        fileId: -1
      });
    }

    return messages;
  });
});

// [END] Computed

// [START] Methods
const getNodesHistoryMessage = (): string => {
  const selectedNodes = selectedSupportHelpNodes.value;

  if (selectedNodes.length === 0) return '';

  const messages = selectedNodes.map((node: ICurrentSupportHelpTreeItem) => {
    const userMessage = node.Name ? `${t('chat_user')} ${node.Name}` : '';
    const botMessage = node.Conclusion ? `${t('chat_bot')} ${node.Conclusion}` : '';
    return [userMessage, botMessage].filter(Boolean).join(' ');
  });

  return [...messages, `${t('chat_user')} ${t('call_operator')}`].join(' => ');
};

const handleCallOperator = () => {
  const message = getNodesHistoryMessage() || t('call_operator');

  emits('sendMessage', message);

  changeSupportHelpTreeProcces.value = false;

  handleClearSelectedSupportHelpNodes();
};

const handleStartChangeSupportHelpTreeProcces = () => {
  changeSupportHelpTreeProcces.value = true;
};

const handleEndHelp = () => {
  handleClearSelectedSupportHelpNodes();
  router.back();
};

const handleSelectSupportHelpNode = (index: number) => {
  const selectedNode: ISupportHelpTreeItem = currentSupportHelpTree.value[index];
  
  if (!selectedNode) return;

  selectedNodeIsConclusion.value = !!selectedNode?.IsConclusion;
  selectedSupportHelpNodeNames.value.push(selectedNode.Name);
  currentSupportHelpTree.value = selectedNode?.Childrens || [];
  selectedSupportHelpNodes.value.push({
    ...selectedNode,
    Added: $dayjs().format('DD.MM.YYYY HH:mm:ss')
  });
};

// const handleClearSelectedSupportHelpNodes = (one = false) => {
//   if (one) {
//     selectedSupportHelpNodes.value.pop();
//     selectedSupportHelpNodeNames.value.pop();
    
//     let findedCurrentSupportHelpTree: ISupportHelpTreeItem[] = cloneDeep(supportHelpTree.value);

//     for (let i = 0; i < selectedSupportHelpNodeNames.value.length; i++) {
//       const currentNodeName: string = selectedSupportHelpNodeNames.value[i];
//       const nestedNodes: ISupportHelpTreeItem[] = findedCurrentSupportHelpTree;
//       const findedNode: ISupportHelpTreeItem | null = nestedNodes.find(
//         (node) => node.Name === currentNodeName
//       ) 
//       || null;

//       selectedNodeIsConclusion.value = Boolean(findedNode?.IsConclusion);
//       findedCurrentSupportHelpTree = findedNode?.Childrens || [];
//     }

//     currentSupportHelpTree.value = findedCurrentSupportHelpTree;
//   } else {
//     selectedSupportHelpNodes.value = [];
//     selectedSupportHelpNodeNames.value = [];
//     selectedNodeIsConclusion.value = false;
//     currentSupportHelpTree.value = cloneDeep(supportHelpTree.value);
//   }  
// };

const handleClearSelectedSupportHelpNodes = (one = false) => {
  if (one) {
    selectedSupportHelpNodes.value.pop();
    selectedSupportHelpNodeNames.value.pop();

    let currentTree: ISupportHelpTreeItem[] = cloneDeep(supportHelpTree.value);

    selectedSupportHelpNodeNames.value.forEach((nodeName) => {
      const foundNode = currentTree.find(node => node.Name === nodeName);

      selectedNodeIsConclusion.value = Boolean(foundNode?.IsConclusion);

      currentTree = foundNode?.Childrens || [];
    });

    currentSupportHelpTree.value = currentTree;
    return;
  }

  selectedSupportHelpNodes.value = [];
  selectedSupportHelpNodeNames.value = [];
  selectedNodeIsConclusion.value = false;
  currentSupportHelpTree.value = cloneDeep(supportHelpTree.value);
};
// [END] Methods

// [START] Hooks
onMounted(async () => {
  supportHelpTree.value = await store.dispatch('techSupport/getSupportHelpTree');
  currentSupportHelpTree.value = supportHelpTree.value;
});

watch(
  () => supportHelpTreeMessages.value,
  (value) => {
    if (value) {
      emits('updateHelpTree', supportHelpTreeMessages.value);
    }
  },
);
// [END] Hooks
</script>