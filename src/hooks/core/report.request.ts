import axios from "axios"
import type { ObtenerReporte, ReporteGeneral } from "./report"
import type { OutstandingEmployeesRequest, OutstandingEmployeesResponse } from "../admin/admin"

const API_BASE = `${import.meta.env.VITE_API_BASE_URL}/core/generate-report`

export const getReport = async(employee: ObtenerReporte) => {
    const response = await axios.post<ReporteGeneral>(`${API_BASE}/obtener-reporte`, employee)
    return response.data;
}

export const GetEmployeeScore = async (params: OutstandingEmployeesRequest): Promise<OutstandingEmployeesResponse> => {
    try {
        const url = `${API_BASE}/obtener-sobresalientes`;
        const { data } = await axios.post<OutstandingEmployeesResponse>(url, params);
        return data;
    } catch (error) {
        console.error(error);
        throw new Error("Error al obtener empleados sobresalientes");
    }
}