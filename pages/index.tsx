import Head from 'next/head'
import GeneVaultProfile from '@/components/GeneVaultProfile'

export default function Home() {
  return (
    <>
      <Head>
        <title>Gene Vault - Bio Profile Dashboard</title>
        <meta name="description" content="Advanced genetic analysis and personalized health insights" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <GeneVaultProfile />
    </>
  )
}