import { Hero } from "@/src/components/Hero";
import { About } from "@/src/components/About";
import { Skills } from "@/src/components/Skills";
import { Projects } from "@/src/components/Projects";
import { Experience } from "@/src/components/Experience";
import { Contact } from "@/src/components/Contact";
import { supabaseAdmin } from "@/lib/supabase";

export const revalidate = 0; // Revalidate immediately

export default async function Home() {
  const { data: projects } = await supabaseAdmin
    .from("projects")
    .select("*")
    .eq("show_on_home", true)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects
        limit={6}
        showViewAll={true}
        featuredOnly={true}
        initialProjects={projects || []}
      />
      <Experience />
      {/* <Contact /> */}
    </>
  );
}
