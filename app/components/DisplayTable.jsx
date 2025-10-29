"use client";
import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getUserID, QuizManager } from "./app_manager";
import { toast } from "sonner";
function DisplayTable() {
  const quizManager = new QuizManager();
  const [history, setHistory] = useState([]); // ✅ state
  const [loading, setLoading] = useState(false); // ✅ state

  useEffect(() => {
    const get = async () => {
      setLoading(true);
      const userId = getUserID();
      if (!userId) return;
      const history = await quizManager.getHistory(userId);
      if (history.error) {
        toast(history.error);
        setLoading(false);
        return;
      }
      setLoading(false);
      setHistory(history.history)
    };
    
    get();
  }, []);
  return (
    <>
      {loading && !history? (
        <p>loading.....</p>
      ) : (
        
       <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Category</TableHead>
              <TableHead>Level</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Percentage</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {history.map((grade) => (
              <TableRow key={grade?.id}>
                <TableCell>{grade?.category}</TableCell>
                <TableCell>
                  {grade?.level === "mid" ? "Medium" : grade?.level?.charAt(0).toUpperCase()+grade?.level.slice(1)}
                </TableCell>
                <TableCell>{grade?.score}/10</TableCell>
                <TableCell>{grade?.percentage}%</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
       
      )}
    </>
  );
}

export default DisplayTable;
