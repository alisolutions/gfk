import Hero from '@/components/home/Hero';
import WhyGFK from '@/components/home/WhyGFK';
import ServicesSnapshot from '@/components/home/ServicesSnapshot';
import ProcessSnapshot from '@/components/home/ProcessSnapshot';
import ProofBand from '@/components/home/ProofBand';
import FinalCTA from '@/components/home/FinalCTA';

export default function Home({ params: { locale } }: { params: { locale: string } }) {
  return (
    <>
      <Hero locale={locale} />
      <WhyGFK />
      <ServicesSnapshot locale={locale} />
      <ProcessSnapshot />
      <ProofBand />
      <FinalCTA locale={locale} />
    </>
  );
}
