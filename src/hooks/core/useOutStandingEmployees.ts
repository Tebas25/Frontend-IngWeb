import { useCallback, useState } from "react"
import type { CompleteReport, OutstandingEmployeesRequest } from "../admin/admin"
import { GetEmployeeScore } from "./report.request";

export const useOutStandingEmployees = () => {
    const [employees, setEmployees] = useState<CompleteReport[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<String | null>(null);

    const getEmployees = useCallback(async (params: OutstandingEmployeesRequest) => {
        setLoading(true)
        setError(null);
        try {
            const response = await GetEmployeeScore(params);
            setEmployees(response.Empleados)
            return true
        }catch (err) {
            const msg = err instanceof Error ? err.message : "Error desconocido al obtener empleados";
            setError(msg);
            setEmployees([]);
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        employees,
        loading,
        error,
        getEmployees
    }
}