import { Typography, Alert, Divider } from "antd";
import OuterLink from "../components/Links/linkText";

import PersonalInfo from "../modules/info";
import Selfie from "@/assets/selfie4.png";
const { Text, Paragraph, Title } = Typography;

const PersonalIntrouction = () => {
  return (
    <PersonalInfo
      portrait={Selfie}
      name="Ruishi Zou"
      affiliation="Harvard University"
      location="Cambridge, MA, USA"
      googleScholar="https://scholar.google.com/citations?user=fHRnWkUAAAAJ"
      github="https://github.com/ruishizou"
      linkedin="https://www.linkedin.com/in/ruzou"
      email="mailto:ruishi.ray.zou@gmail.com"
      orcid="https://orcid.org/0009-0001-3798-6833"
      twitter="https://twitter.com/ruishi_zou"
      personalStatement={
        <>
          <Paragraph>
            <u>Interests</u>: Human-computer Interaction · Visualization ·
            Human-centered AI · Health/Legal Informatics
          </Paragraph>
          <Paragraph>
            Hello! I am Ruishi, a first-year PhD student at
            Harvard University, advised by
            <OuterLink
              link="https://glassmanlab.seas.harvard.edu/"
              text="Prof. Elena Glassman"
            />{" "}
            at the 
            <OuterLink
              link="http://variationlab.seas.harvard.edu/"
              text="Variation Lab"
            />. I am also a part of Harvard's{" "}
            <OuterLink
              link="https://charm.seas.harvard.edu/"
              text="Center for Human-driven AI Research and Methods (CHARM)"
            />{" "}
            community. Previously, I earned my master's degree in Computer Science from UC San Diego (where you may know me as "Ray") 
            and my bachelor's degree in Computer Science from Tongji University.
          </Paragraph>
          <Paragraph>
            I <b>design and build intelligent systems</b> that empower humans to
            make sense of rich information, with the vision of applying them in
            critical societal domains (e.g., health, legal). I research by
            making: I use human-centered design methods to identify
            task-specific needs; I leverage theories from human cognition and
            technical advances from visualization and artificial intelligence
            (AI) to inform system design; and I evaluate the systems through
            mixed-method user studies.
          </Paragraph>
          <Paragraph>
            I am the author of papers at many top-tier academic venues, including ACM
            CHI, IEEE VIS/TVCG, and ACL. My work has also been acknowledged by the
            research community, receiving Honorable Mention Awards at CHI 2025{" "}
            <OuterLink
              link="https://programs.sigchi.org/chi/2025/program/content/188659"
              text="🏅"
            />
            , and CHI 2026
            <OuterLink
              link="https://programs.sigchi.org/chi/2026/program/content/222396"
              text="🏅"
            />
            .
          </Paragraph>
          {/* <Paragraph>
            My research lies at the intersection of human-computer interaction
            (HCI), visualization and artificial intelligence (AI). I view myself
            as a system-HCI researcher: I am interested in exploring{" "}
            <b>
              how to build intelligent interfaces/tools to support cognitive
              tasks
            </b>
            . In my past works, I have prototyped, engineered, and evaluated
            systems for reading/writing, sensemaking, and decision-making.
            Through those works, I have gathered a broad spectrum of skills and
            research methods -- from training AI models to building interactive
            systems, from quantitative to qualitative research.
          </Paragraph> */}
          <Paragraph></Paragraph>
          <Alert
            style={{
              width: "100%",
              padding: "auto",
              margin: "0 auto",
              // textAlign: "center",
              // fontWeight: "bold",
            }}
            type="warning"
            title={
              <Text>
                {/* 🧳{" "}
                <b>
                  I will be attending VIS 2026 in person (and also as a student volunteer) in Boston--looking forward to (re)VIS-isting old and new friends! <OuterLink link="https://ieeevis.org/year/2026/program/content/?search=ruishi+zou" text="Check out my paper in VIS 2026!" />
                </b>< br /> */}
                👋 Always happy to connect and chat!
                <br />
                📊 If you are interested in participating in ongoing projects at Variation Lab (with other lab members or me), please check out the information on our lab's <OuterLink link="https://variationlab.seas.harvard.edu/contact" text="Contact" /> page.
              </Text>
            }
          />
        </>
      }
      morePersonalStatement={
        <>
          <Paragraph>
            My previous experience concentrated on HCI and applied AI topics
            (mostly research, with some industry). I have strived to build
            long-term, collaborative relationships with my mentors, learning
            from their expertise while contributing my own capability to shared
            goals:
            <ul>
              <li>
                I worked closely with{" "}
                <OuterLink
                  link="https://tjdi.tongji.edu.cn/TeacherDetail.do?id=5056&lang=en"
                  text="Prof. Qing Chen"
                />{" "}
                at the
                <OuterLink
                  link="https://idvxlab.com/"
                  text="Intelligent Big Data Visualization Lab (iDVx Lab)"
                />{" "}
                /<OuterLink link="https://qlab.org.cn/" text="Q-Lab" />{" "}
                (2022 - 2023), during which I co-authored an IEEE TVCG paper and
                was offered an internship at the
                <OuterLink
                  link="https://ava.antv.antgroup.com/en/"
                  text="AVA team"
                />{" "}
                from Ant Group.
              </li>
              <li>
                Supported by{" "}
                <OuterLink
                  link="https://see.tongji.edu.cn/info/1398/11358.htm"
                  text="Prof. Chen Ye"
                />
                , I successfully ran an HCI interest group at Tongji
                University for 3 years (2023 - 2026; currently paused, but
                exploring ways to continue in another form). Using my knowledge,
                I tutor and collaborate with undergraduate students on
                interest-driven research projects on HCI. Such efforts have
                resulted in an award-winning publication at CHI 2025, and four others at top-tier venues (three of which I
                am part of the author team).
              </li>
              <li>
                I have maintained a long-term collaboration (2023 - 2026) with researchers
                from Northeastern University, working with
                <OuterLink
                  link="https://www.dakuowang.com/"
                  text="Prof. Dakuo Wang"
                />
                ,{" "}
                <OuterLink
                  link="https://www.bingshengyao.com/"
                  text="Dr. Bingsheng (Arthur) Yao"
                />{" "}
                from the{" "}
                <OuterLink
                  link="https://hailab.io/"
                  text="Human-Centered Artificial Intelligence Lab"
                />
                , and
                <OuterLink
                  link="http://www.lacepadilla.com/"
                  text="Prof. Lace Padilla"
                />{" "}
                from the{" "}
                <OuterLink
                  link="https://vis.khoury.northeastern.edu/"
                  text="Khoury Vis Lab"
                />
                . In the collaboration, I worked on projects spanning from HCI &
                VIS to NLP, with papers accepted or targeting top conferences
                such as ACL, NAACL, VIS, and CHI.
              </li>
              <li>
                I have also been a visiting member of the{" "}
                <OuterLink link="https://sea-lab.space/" text="SEA Lab" /> at
                Columbia University (2025 - 2026), advised by{" "}
                <OuterLink
                  link="https://orsonxu.com/"
                  text="Prof. Xuhai (Orson) Xu"
                />. In this collaboration, I have worked on projects at the intersection of HCI, AI, and health
                informatics, most notably with an award-winning paper at CHI 2026.{" "}
              </li>
              <li>
                Besides those formal collaborations, I have also been situated in the broader{" "}
                <OuterLink link="https://designlab.ucsd.edu/" text="Design Lab" /> community at the 
                University of California, San Diego (2025 - 2026).{" "}
              </li>
              <li>
                ... and hopefully many more collaborations to come in the
                future!
              </li>
            </ul>
            <Paragraph>
              Fun facts: 1) before diving deep into new knowledge, I love to
              approach it with first-order intuitions, hence my passion for
              narrating insights with visualizations; 2) I usually prefer my
              interface to be direct manipulation, even in the age of chatbots;
              3) besides research, I am a car/aviation enthusiast: I watch
              motorsport races and sim race F1/WRC machines.{" "}
            </Paragraph>
          </Paragraph>
        </>
      }
    ></PersonalInfo>
  );
};

export default PersonalIntrouction;
