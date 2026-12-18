import EducationPage from '../../components/EducationPage';

// US variant. Served directly at /education/us (shareable, separately cached) and
// as the rewrite target for US-geo visitors hitting /education (see middleware.ts).
export default function EducationUs() {
  return <EducationPage region="us" />;
}
