"use client";
import dynamic from "next/dynamic";
import { useWalletConnect } from "./useWalletConnet";

// Import dynamique de WalletMultiButton avec ssr désactivé
const WalletMultiButtonDynamic = dynamic(
  () => import("@solana/wallet-adapter-react-ui").then(mod => mod.WalletMultiButton),
  { ssr: false }
);

export function WalletConnect() {
  useWalletConnect();
  return <WalletMultiButtonDynamic />;
}
