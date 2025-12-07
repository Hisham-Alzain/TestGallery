import type { NextPage } from "next";
import type { AppProps } from "next/app";
import Head from "next/head";
import { Router, useRouter } from "next/router";

import NiceModal from "@ebay/nice-modal-react";
import NProgress from "nprogress";

import type { EmotionCache } from "@emotion/cache";
import { CacheProvider } from "@emotion/react";

import themeConfig from "@/configs/dashboardTemplateConfig";

import MUIThemeProvider from "@/@core/theme/MUIThemeProvider";
import UserLayout from "src/layouts/UserLayout";

import { SettingsConsumer, SettingsProvider } from "src/@core/context/settingsContext";

import { createEmotionCache } from "@/@core/theme/create-emotion-cache";

import "react-perfect-scrollbar/dist/css/styles.css";

import { tajawalFont } from "@/styles/fonts";
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer, toast } from "react-toastify";

import { AuthGuard } from "@/guards/AuthGuard";
import { getAxiosErrorMessage } from "@/lib/http-client";
import { AppSubjects } from "@/modules/acl/ability-store";
import { AxiosError } from "axios";
import { PropsWithChildren, ReactElement, ReactNode, useState } from "react";
import "react-toastify/dist/ReactToastify.css";
import "../styles/globals.css";

export type CustomNextPage<P = object, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
  guard?: "auth" | "guest";
  subject?: AppSubjects;
};

type ExtendedAppProps = AppProps & {
  Component: CustomNextPage;
  emotionCache: EmotionCache;
};

const clientSideEmotionCache = createEmotionCache();

if (themeConfig.routingLoader) {
  Router.events.on("routeChangeStart", () => NProgress.start());
  Router.events.on("routeChangeError", () => NProgress.done());
  Router.events.on("routeChangeComplete", () => NProgress.done());
}

const App = (props: ExtendedAppProps) => {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props;

  const router = useRouter();

  const [mutationCache] = useState(
    () =>
      new MutationCache({
        onError(error: any) {
          const axiosError = error as AxiosError<any>;
          const errorMessage = getAxiosErrorMessage(axiosError);

          toast.error(errorMessage);
          if (axiosError?.response?.status === 401) {
            router.replace("/login?returnURL=" + router.pathname);
          }
        }
      })
  );

  const [queryCache] = useState(
    () =>
      new QueryCache({
        onError(error: any) {
          const axiosError = error as AxiosError<any>;
          const errorMessage = getAxiosErrorMessage(axiosError);

          toast.error(errorMessage);
          if (axiosError?.response?.status === 401) {
            router.replace("/login?returnURL=" + router.pathname);
          }
        }
      })
  );

  const [queryClient] = useState(
    () =>
      new QueryClient({
        mutationCache,
        queryCache,
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            staleTime: 0
          }
        }
      })
  );

  const getLayout = Component.getLayout ?? ((page) => <UserLayout>{page}</UserLayout>);

  const Guard =
    Component.guard === "guest"
      ? ({ children }: PropsWithChildren) => children
      : AuthGuard;

  return (
    <CacheProvider value={emotionCache}>
      <Head>
        <title>معرض ثانوية بدر الدين الحسني ج</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <style jsx global>{`
          html {
            font-family: ${tajawalFont.style.fontFamily};
          }
        `}</style>

        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
        <meta name="msapplication-TileColor" content="#2d89ef" />
        <meta name="theme-color" content="#ffffff" />
      </Head>

      <QueryClientProvider client={queryClient}>
        <SettingsProvider>
          <SettingsConsumer>
            {({ settings }) => (
              <MUIThemeProvider settings={settings}>
                <NiceModal.Provider>
                  {/* @ts-ignore */}
                  <Guard>
                    {getLayout(<Component {...pageProps} />)}
                  </Guard>
                </NiceModal.Provider>

                <ToastContainer
                  rtl
                  closeOnClick
                  newestOnTop
                  autoClose={3000}
                />
              </MUIThemeProvider>
            )}
          </SettingsConsumer>
        </SettingsProvider>
      </QueryClientProvider>
    </CacheProvider>
  );
};

export default App;
