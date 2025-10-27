<template>
  <main class="auth-main">
    <div class="auth-main__content">
      <section class="auth-card">
        <!--Шаг 1-->
        <div
          v-if="currentStep === 1"
          :key="`currentStep-${currentStep}`"
          class="auth-card__form-box"
        >
          <h1 class="auth-card__title">{{ t('registration') }}</h1>
          <div class="auth-card__text">
            <p>
              {{ t('registration_hint') }}
            </p>
          </div>
          <form
            class="auth-form"
            :key="'registration-step-' + currentStep"
            @submit.prevent
          >
            <sm-input
              v-model="form.phone"
              :label="t('phone')"
              type="phone"
              class="auth-form__input"
            />
            <div class="auth-form__buttons auth-form__buttons--center">
              <sm-button
                nativeType="submit"
                class="auth-form__button"
                type="primary"
                :loading="isLoadingGetFlashCallCode"
                :disabled="isStep1ButtonDisabled"
                @click="handleGetFlashCallCode"
              >{{ t('next') }}</sm-button>
            </div>
          </form>
        </div>

        <!--Шаг 2-->
        <div
          v-if="currentStep === 2"
          :key="`currentStep-${currentStep}`"
          class="auth-card__form-box"
        >
          <template v-if="requestType === 'call'">
            <h1 class="auth-card__title">{{ t('enter_code') }}</h1>
            <div class="auth-card__text">
              <p v-html="t('enter_code_hint', [phoneCompressed])"></p>
            </div>
            <form
              class="auth-form"
              :key="'registration-step-' + currentStep"
              @submit.prevent
            >
              <sm-input
                v-model="form.code"
                :label="t('code_digits')"
                type="text"
                :error="errors.code"
                :mask-options="{ mask: '####' }"
                class="auth-form__input"
              />

              <div class="auth-form__code-action">
                <sm-text-button
                  class="auth-form__code-button auth-form__code-button--timer"
                  type="primary"
                  :disabled="isResendCodeButtonDisabled"
                  @click="handleGetFlashCallCode"
                >{{ codeResendCallButton }}</sm-text-button>
                <sm-text-button
                  v-show="showResendCodeButton"
                  class="auth-form__code-button"
                  type="primary"
                  @click="handleSendCheckCode"
                >{{ t('get_sms') }}</sm-text-button>
              </div>
              <div class="auth-form__buttons">
                <sm-text-button
                  class="auth-form__button auth-form__button--text"
                  type="primary"
                  @click="handleGoBack"
                >{{ t('go_back') }}</sm-text-button>
                <sm-button
                  nativeType="submit"
                  type="primary"
                  class="auth-form__button"
                  :loading="isLoadingCheckAccessCode"
                  :disabled="isStep2ButtonDisabled"
                  @click="handleCheckAccessCode"
                >{{ t('next') }}</sm-button>
              </div>
            </form>
          </template>
          <template v-if="requestType === 'sms'">
            <h1 class="auth-card__title">{{ t('enter_code') }}</h1>
            <div class="auth-card__text">
              <p v-html="t('code_sent_on', [phoneCompressed])"></p>
            </div>
            <form
              class="auth-form"
              :key="'registration-step-' + currentStep"
              @submit.prevent
            >
              <sm-input
                v-model="form.code"
                :label="t('code_from_sms')"
                type="text"
                :error="errors.code"
                :maskOptions="{ mask: '####' }"
                class="auth-form__input"
              />

              <div class="auth-form__code-action">
                <sm-text-button
                  class="auth-form__code-button auth-form__code-button--timer"
                  type="primary"
                  :disabled="isResendCodeButtonDisabled"
                  @click="handleSendCheckCode"
                >{{ codeResendSmsButton }}</sm-text-button>
                <sm-text-button
                  v-show="showResendCodeButton"
                  class="auth-form__code-button"
                  type="primary"
                  @click="handleGetFlashCallCode"
                >{{ t('get_call_button') }}</sm-text-button>
              </div>
              <div class="auth-form__buttons">
                <sm-text-button
                  class="auth-form__button auth-form__button--text"
                  type="primary"
                  @click="handleGoBack"
                >{{ t('go_back') }}</sm-text-button>
                <sm-button
                  nativeType="submit"
                  type="primary"
                  class="auth-form__button"
                  :loading="isLoadingCheckAccessCode"
                  :disabled="isStep2ButtonDisabled"
                  @click="handleCheckAccessCode"
                >{{ t('next') }}</sm-button>
              </div>
            </form>
          </template>
        </div>

        <!--Шаг 3-->
        <div
          v-if="currentStep === 3"
          :key="`currentStep-${currentStep}`"
          class="auth-card__form-box"
        >
          <h1 class="auth-card__title">{{ t('create_password') }}</h1>
          <div class="auth-card__text">
            <p>{{ t('password_validation') }}</p>
          </div>
          <form
            class="auth-form"
            @submit.prevent
          >
            <sm-input
              v-model="form.password"
              :label="t('password')"
              :hint="t('password_validation')"
              type="password"
              class="auth-form__input"
            />

            <div class="auth-form__buttons">
              <sm-text-button
                class="auth-form__button auth-form__button--text"
                type="primary"
                @click="handleGoBack"
              >{{
                t('go_back') }}</sm-text-button>
              <sm-button
                nativeType="submit"
                type="primary"
                class="auth-form__button"
                :disabled="isStep3ButtonDisabled"
                @click="handleGoNext"
              >{{ t('next') }}</sm-button>
            </div>
          </form>
        </div>

        <!--Шаг 4-->
        <div
          v-if="currentStep === 4"
          :key="`currentStep-${currentStep}`"
          class="auth-card__form-box"
        >
          <h1 class="auth-card__title">{{ t('repeat_password') }}</h1>
          <div class="auth-card__text">
            <p>{{ t('repeat_password_text') }}</p>
          </div>
          <form
            class="auth-form"
            @submit.prevent
          >
            <sm-input
              v-model="form.repeatPassword"
              :label="t('password')"
              :hint="t('password_validation')"
              type="password"
              :error="errors.repeatPassword"
              class="auth-form__input"
            />

            <div class="privacy-policy">
              <the-checkbox
                v-model="form.isPrivacyPolicy"
                class="privacy-policy__checkbox"
              />
              <div class="privacy-policy__label">
                {{ t('privacy_policy_text') }}
                <a
                  href="#"
                  class="privacy-policy__link"
                  @click.prevent="handleOpenDataPolicyModal"
                >{{ t('privacy_policy')
                  }}</a>
              </div>
            </div>
            <div class="auth-form__buttons">
              <sm-text-button
                class="auth-form__button auth-form__button--text"
                type="primary"
                @click="handleGoBack"
              >{{
                t('go_back') }}</sm-text-button>
              <sm-button
                nativeType="submit"
                type="primary"
                class="auth-form__button"
                :disabled="isStep4ButtonDisabled"
                @click="handleGoNext"
              >{{ t('next') }}</sm-button>
            </div>
          </form>
        </div>

        <!--Шаг 5-->
        <div
          v-if="currentStep === 5"
          :key="`currentStep-${currentStep}`"
          class="auth-card__form-box"
        >
          <h1 class="auth-card__title">{{ t('personal_info') }}</h1>
          <div class="auth-card__text">
            <p>
              {{ t('personal_info_hint') }}
            </p>
          </div>
          <form
            class="auth-form"
            @submit.prevent
          >
            <sm-input
              v-model="form.lastName"
              :label="t('last_name')"
              type="text"
              class="auth-form__input"
            />

            <sm-input
              v-model="form.firstName"
              :label="t('first_name')"
              type="text"
              class="auth-form__input"
            />

            <sm-input
              v-model="form.secondName"
              :label="t('second_name')"
              type="text"
              class="auth-form__input"
            />

            <sm-input
              :modelValue="form.birthday"
              @input="handleInput"
              :label="t('birthday')"
              showCancel
              v-maska:[mask]
            />

            <div class="auth-form__buttons auth-form__buttons--center">
              <sm-button
                nativeType="submit"
                type="primary"
                class="auth-form__button"
                :loading="isLoadingRegister"
                @click="handleRegister"
              >{{ t('next') }}</sm-button>
            </div>
          </form>
        </div>

        <!--Шаг 6-->
        <div
          v-if="currentStep === 6"
          :key="`currentStep-${currentStep}`"
          class="auth-card__form-box"
        >
          <h1 class="auth-card__title">{{ t('personal_account_adding') }}</h1>
          <add-ident-form
            @addAccountByIdent="handleAddAccountByIdent"
            class="auth-card__add-ident-form"
          >
            <template #button>
              <sm-text-button
                class="auth-form__button auth-form__button--text"
                type="primary"
                @click="handleSkipStep"
              >{{ t('skip') }}</sm-text-button>
            </template>
          </add-ident-form>
        </div>
      </section>
    </div>
  </main>
  <sm-modal
    v-model="dataPolicyModal"
    :title="t('data_policy_modal_title')"
  >
    <template #body>
      <div v-html="dataPolicyText"></div>
    </template></sm-modal>
</template>
<i18n src="@/views/auth/messages.json"></i18n>
<script lang="ts" setup>
import { INotificationsPlugin } from '@/plugins/notifications/@types';

import { ref, reactive, computed, inject, watch, onMounted, nextTick } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { useConfig } from '@/composables/config';
import { getAccessToken } from '@/utils/authService';
import { getPersonalDataPolicy } from '@/api/public';
import { useI18n } from 'vue-i18n';
import { vMaska } from 'maska';

import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';
import SmInput from '@/components/ui/form/SmInput/SmInput.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import TheCheckbox from '@/components/ui/form/TheCheckbox/TheCheckbox.vue';
import AddIdentForm from '@/components/common/AddIdent/AddIdentForm.vue';
import SmModal from '@/components/ui/SmModal/SmModal.vue';

import '@/views/auth/style.scss';

// [START] Types and interfaces
interface IForm {
  phone: string;
  code: string;
  password: string;
  repeatPassword: string;
  lastName: string;
  firstName: string;
  secondName?: string;
  birthday: string;
  isPrivacyPolicy: boolean;
  ident?: string;
}

interface IErrors {
  code: string;
  repeatPassword: string;
}
// [END] Types and interfaces

// Composables

const { t } = useI18n();
const { createPush } = inject('notifications-plugin') as INotificationsPlugin;
const store = useStore();
const router = useRouter();

// [START] Variables
const { getAppSettings } = useConfig();

const appSettings = getAppSettings();
const accountSelectMode = appSettings?.accountSelectMode;

const form = reactive<IForm>({
  phone: '',
  code: '',
  password: '',
  repeatPassword: '',
  lastName: '',
  firstName: '',
  secondName: '',
  birthday: '',
  isPrivacyPolicy: false,
  ident: '',
});
const errors = reactive<IErrors>({ code: '', repeatPassword: '' });

const isLoadingGetFlashCallCode = ref(false);
const isLoadingCheckAccessCode = ref(false);
const isLoadingRegister = ref(false);

const currentStep = ref(1);
const codeResendTimer = ref(0);
const phoneCompressed = ref('');
const requestType = ref('call');
const codeRefreshInterval = ref<ReturnType<typeof setTimeout>>();
const dataPolicyModal = ref(false);
const dataPolicyText = ref('');
// [END] Variables

// [START] Computed
// const logoLink = computed((): string | null => {
//   return appSettings?.logoLink && appSettings?.logoLink.length
//     ? appSettings?.logoLink
//     : null;
// });

const codeResendCallButton = computed((): string => {
  return codeResendTimer.value > 0
    ? `${t('call_again_after')} ${codeResendTimer.value} ${t('seconds')}`
    : t('call_again');
});

const codeResendSmsButton = computed((): string => {
  return codeResendTimer.value > 0
    ? `${t('send_sms_again_after')} ${codeResendTimer.value} ${t('seconds')}`
    : t('send_sms_again');
});

const registerValidationErrors = computed((): string => {
  if (
    currentStep.value === 5 &&
    (!form.firstName || !form.lastName || !form.birthday)
  ) {
    return t('fields_validation');
  }

  return '';
});

const isStep1ButtonDisabled = computed((): boolean => {
  return form.phone.length < 11;
});

const isResendCodeButtonDisabled = computed((): boolean => {
  return codeResendTimer.value > 0;
});

const isStep2ButtonDisabled = computed((): boolean => {
  return form.code.length < 4;
});

const showResendCodeButton = computed((): boolean => {
  return codeResendTimer.value === 0;
});

const isStep3ButtonDisabled = computed((): boolean => {
  return form.password.length < 8;
});

const isStep4ButtonDisabled = computed((): boolean => {
  return (
    form.repeatPassword.length < 8 ||
    !!errors.repeatPassword ||
    !form.isPrivacyPolicy
  );
});

const mask = computed(() => ({
  mask: '##.##.####'
}))
// [END] Computed

// [START] Watch
watch(
  () => form.repeatPassword,
  (val: string, oldVal: string): void => {
    if (val !== oldVal) {
      if (val.length >= form.password.length && val !== form.password) {
        errors.repeatPassword = t('repeat_password_validation');
        return
      }

      errors.repeatPassword = '';
    }
  },
);

watch(
  () => form.phone,
  (val: string, oldVal: string | undefined): void => {
    if (val !== oldVal && codeResendTimer.value) {
      // Сброс таймера при вводе другого номера телефона при возврате на страницу с шагом №1
      clearInterval(codeRefreshInterval.value);
      codeResendTimer.value = 0;
      errors.code = '';
    }
  },
  { immediate: true },
);
// [END] Watch

// [START] Hooks
onMounted(() => {
  loadDataPolicyText();
});
// [END] Hooks

// [START] Methods
const setCodeResendTimer = (): void => {
  codeResendTimer.value = 60;

  if (codeRefreshInterval.value) {
    clearInterval(codeRefreshInterval.value);
  }

  codeRefreshInterval.value = setInterval((): void => {
    if (codeResendTimer.value === 0) {
      clearInterval(codeRefreshInterval.value);
    }

    if (codeResendTimer.value > 0) {
      codeResendTimer.value -= 1;
    }
  }, 1000);
};

const formatPhone = (val: string): string => (
  `+${val[0]}&nbsp;${val.substring(1, 4)}&nbsp;${val.substring(4, 7)}-${val.substring(7, 9)}-${val.substring(9, 11)}`
)

const goNext = (): void => {
  currentStep.value += 1;
};

const goToHomePage = (): void => {
  router.push({ name: 'Home' });
};

const handleGetFlashCallCode = async () => {
  if (requestType.value === 'sms') requestType.value = 'call';

  isLoadingGetFlashCallCode.value = true;

  const { phone, code } = form;

  if (code) {
    form.code = '';
  }

  // Если пользователь вернулся на предыдущий шаг №1 и код уже был отправлен, 
  // то при клике на кнопку "Далее" просто перейти к следующему шагу без 
  // отправки запроса
  if (currentStep.value === 1 && codeResendTimer.value) return goNext();

  try {
    // const response = await store.dispatch('auth/sendCheckCodeFlashCall', {
    //   phone,
    //   dontCheck: true,
    // });
    const response = await store.dispatch('auth/sendCheckCodeByVoiceCall', { phone })

    const { error } = response;

    if (error) throw error;

    if (currentStep.value === 1) {
      phoneCompressed.value = formatPhone(form.phone);

      goNext();
    }

    if (codeResendTimer.value) return;

    setCodeResendTimer();

    createPush({
      type: 'success',
      message: t('wait_for_call'),
      duration: 3000,
    });
  } catch (error) {
    createPush({
      type: 'error',
      message: error as string,
      duration: 3000,
    });
  } finally {
    isLoadingGetFlashCallCode.value = false;
  }
};

const handleSendCheckCode = async () => {
  const { phone } = form;

  form.code = '';
  errors.code = '';

  try {
    const response = await store.dispatch('auth/sendCheckCode', {
      phone,
      dontCheck: true,
    });

    const { error } = response;

    if (error) throw error;

    setCodeResendTimer();
    createPush({
      type: 'success',
      message: t('code_sent_sms'),
      duration: 3000,
    });

    requestType.value = 'sms';
  } catch (error) {
    createPush({
      type: 'error',
      message: error as string,
      duration: 3000,
    });
  }
};

const handleCheckAccessCode = async () => {
  isLoadingCheckAccessCode.value = true;
  const { phone, code } = form;

  try {
    const response = await store.dispatch('auth/checkAccessCode', {
      phone,
      code,
    });

    const { IsCorrect } = response;

    if (IsCorrect) {
      errors.code = '';
      goNext();
      return;
    }

    errors.code = t('sms_code_incorrect');
  } catch (error) {
    createPush({
      type: 'error',
      message: error as string,
      duration: 3000,
    });
  } finally {
    isLoadingCheckAccessCode.value = false;
  }
};

const handleOpenDataPolicyModal = (): void => {
  if (!dataPolicyText.value) return;
  dataPolicyModal.value = true;
};

const loadDataPolicyText = async () => {
  try {
    const host = window.location.protocol + '//' + window.location.hostname;

    const data = await getPersonalDataPolicy({
      host,
    });

    if (data) {
      dataPolicyText.value = data
        .split('\n')
        .map(
          (x: any) =>
            '<p>' +
            x
              .replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&#039;') +
            '</p>',
        )
        .join('');
    }
  } catch (error) {
    console.log(error);
  }
};

const handleRegister = async () => {
  const errorMessage = registerValidationErrors.value;

  if (errorMessage) {
    createPush({
      type: 'error',
      message: errorMessage,
      duration: 3000,
    });
    return;
  }

  isLoadingRegister.value = true;

  const { phone, code, lastName, firstName, secondName, password, birthday } =
    form;

  const fio = `${lastName} ${firstName} ${secondName}`.trim();
  const formData = {
    fio,
    phone,
    password,
    code,
    birthday,
  };

  try {
    const registerResponse = await store.dispatch(
      'auth/registerByPhone',
      formData,
    );

    const { isSucceed, error } = registerResponse;

    if (error) throw error;

    if (isSucceed) {
      const loginData = {
        phone: form.phone,
        password: form.password,
      };

      await store.dispatch('auth/login', loginData);

      const accessToken = getAccessToken();

      if (accessToken && accountSelectMode === 'Ident') {
        goNext();
        return;
      }

      goToHomePage();
    }
  } catch (error) {
    createPush({
      type: 'error',
      message: error as string,
      duration: 3000,
    });
  } finally {
    isLoadingRegister.value = false;
  }
};

const handleInput = (e: Event) => {
  const element = e.target as HTMLInputElement;
  form.birthday = element.value;
  let selectionStart = element.selectionStart;

  nextTick(() => {
    if (selectionStart === 3 || selectionStart === 6) {
      selectionStart += 1;
    }

    element.setSelectionRange(selectionStart, selectionStart);
  });
}

const handleAddAccountByIdent = (): void => {
  goToHomePage();
};

const handleSkipStep = (): void => {
  goToHomePage();
};

const handleGoNext = (): void => {
  goNext();
};

const handleGoBack = (): void => {
  currentStep.value -= 1;
};
// [END] Methods
</script>
