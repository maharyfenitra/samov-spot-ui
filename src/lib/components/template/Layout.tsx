"use client";
import React, { FC, useMemo } from "react";
import { ReactNode } from "react";
import Head from "next/head";
import Header from "./Header";
import FooterMenu from "./BottomNav";
import styles from "./Layout.module.css";
import { Container } from "../ui";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import { UnsafeBurnerWalletAdapter } from "@solana/wallet-adapter-wallets";
import { clusterApiUrl } from "@solana/web3.js";
import {
  WalletModalProvider,
  WalletDisconnectButton,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import "@solana/wallet-adapter-react-ui/styles.css";

interface LayoutProps {
  children: ReactNode;
  title?: string;
}
const queryClient = new QueryClient();

export const MainLayout = ({
  children,
  title = "SamovAI Trading",
}: LayoutProps) => {
  // The network can be set to 'devnet', 'testnet', or 'mainnet-beta'.
  const network = WalletAdapterNetwork.Devnet;

  // You can also provide a custom RPC endpoint.
  const endpoint = useMemo(() => clusterApiUrl(network), [network]);

  const wallets = useMemo(
    () => [
      /**
       * Select the wallets you wish to support, by instantiating wallet adapters here.
       *
       * Common adapters can be found in the npm package `@solana/wallet-adapter-wallets`.
       * That package supports tree shaking and lazy loading -- only the wallets you import
       * will be compiled into your application, and only the dependencies of wallets that
       * your users connect to will be loaded.
       */
      new UnsafeBurnerWalletAdapter(),
    ],
    []
  );
  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <QueryClientProvider client={queryClient}>
            <div className={styles.layout}>
              <Head>
                <title>{title}</title>
                <meta
                  name="description"
                  content="Advanced AI-powered trading platform"
                />
                <link rel="icon" href="/favicon.ico" />
              </Head>

              <Header />
              <Container className={styles.main} variant="default" size="xl">
                {children}
              </Container>
              <FooterMenu />
            </div>
          </QueryClientProvider>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
};
