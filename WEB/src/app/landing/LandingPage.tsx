import { Container } from "@mui/material";
import InitialPAge from "./InitialPage";
import AllBlogsBanner from "../../features/blogs/AllBlogsBanner";
import AllProjectsBanner from "../../features/projects/AllProjectsBanner";
import AllSkills from "../../features/skills/AllSkills";


export default function LandingPage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 5, md: 12 } }}>
        <InitialPAge/>
        <AllProjectsBanner/>
        <AllBlogsBanner/>
        <AllSkills/>
    </Container>
  );
}
