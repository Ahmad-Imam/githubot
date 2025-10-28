import Link from "next/link";
import { Button } from "~/components/ui/button";

export default async function Home() {
  return (
    <>
      <h1 className="text-red-500">Hello</h1>
      <Button variant="default">Click me</Button>
    </>
  );
}
