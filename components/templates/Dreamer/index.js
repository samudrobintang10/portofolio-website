import Card from "../../elements/Card";
import Reveal from "../../elements/Reveal";
import SectionTitle from "../../elements/SectionTitle";
import {
  CodeIllustration,
  LearningIllustration,
  BugIllustration,
} from "../../elements/WorkIllustrations";
import { workflow } from "../../../data/content";

const icons = [
  <CodeIllustration key="code" />,
  <LearningIllustration key="learning" />,
  <BugIllustration key="bug" />,
];

export default function Dreamer() {
  return (
    <section className="dreamer container-page mb-16 lg:mb-28">
      <SectionTitle title="HOW I WORK" />
      <div className="row-card grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center sm:px-36 md:px-0">
        {workflow.map((item, index) => (
          <Reveal key={item.title} delay={index * 150} direction="zoom">
            <Card icon={icons[index]} title={item.title} desc={item.desc} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
