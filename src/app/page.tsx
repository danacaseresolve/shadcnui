import { Login } from "@/components/features/home/Login";
import { RadarCharts } from "@/components/features/home/RadarCharts";
import CalTodo from "@/components/features/home/CalTodo";
import Forms from "@/components/features/home/Forms";

export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4">
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">
        <RadarCharts />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg"><Login /></div>
      <div className="bg-primary-foreground p-4 rounded-lg"><Forms /></div>
      <div className="bg-primary-foreground p-4 rounded-lg">Testing</div>
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">Testing</div>
      <div className="bg-primary-foreground p-4 rounded-lg"><CalTodo /></div>
    </div>
  );
}
