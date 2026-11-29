import { MessageCircle } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import FaqAccordion from '@/components/common/FaqAccordion';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import { faqs } from '@/data/faqs';
import { ROUTES } from '@/routes/routePaths';

export default function FaqSection() {
  return (
    <section id="faq" className="section scroll-mt-20">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions, Answered"
            description="Can’t find what you’re looking for? We’re happy to help."
          />
          <Reveal delay={0.1}>
            <Button to={ROUTES.contact} variant="outline" icon={MessageCircle} iconPosition="left" className="mt-8">
              Ask Us Anything
            </Button>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-8" delay={0.1}>
          <FaqAccordion items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
