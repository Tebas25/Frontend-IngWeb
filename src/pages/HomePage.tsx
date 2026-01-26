import { useEffect, useState } from 'react';
import Layout from "../components/layout.component";
import { useOutStandingEmployees } from '../hooks/core/useOutStandingEmployees';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { Avatar } from 'primereact/avatar';
import { Skeleton } from 'primereact/skeleton';
import '../styles/homePage.css';

const HomePage = () => {
    const { employees, loading, getEmployees } = useOutStandingEmployees();
    
    // Filtros por defecto: Mes actual y Año actual
    const [year, setYear] = useState<number>(new Date().getFullYear());
    const [month, setMonth] = useState<number>(new Date().getMonth() + 1);

    const months = [
        { label: 'Enero', value: 1 }, { label: 'Febrero', value: 2 }, { label: 'Marzo', value: 3 },
        { label: 'Abril', value: 4 }, { label: 'Mayo', value: 5 }, { label: 'Junio', value: 6 },
        { label: 'Julio', value: 7 }, { label: 'Agosto', value: 8 }, { label: 'Septiembre', value: 9 },
        { label: 'Octubre', value: 10 }, { label: 'Noviembre', value: 11 }, { label: 'Diciembre', value: 12 }
    ];

    useEffect(() => {
        handleSearch();
    }, []);

    const handleSearch = () => {
        getEmployees({ Ano: year, Mes: month });
    };

    const getInitials = (name: string, surname: string) => 
        `${name ? name.charAt(0) : ''}${surname ? surname.charAt(0) : ''}`;

    // --- RENDERIZADO DEL GANADOR (TOP 1) ---
    const renderWinner = () => {
        if (!employees || employees.length === 0) return null;
        const winner = employees[0];

        return (
            <div className="winner-section">
                <div className="winner-card">
                    <div className="winner-badge">
                        <i className="pi pi-star-fill"></i> #1 EMPLEADO DEL MES
                    </div>
                    
                    <div className="winner-content">
                        <Avatar 
                            label={getInitials(winner.Nombre, winner.Apellido)} 
                            shape="circle" 
                            className="winner-avatar"
                        />
                        <h2 className="winner-name">{winner.Nombre} {winner.Apellido}</h2>
                        <p className="winner-score">Score Total: {winner.Score}</p>
                        
                        <div className="winner-stats">
                            <div className="stat-box">
                                <span className="stat-label">Horas Trabajadas</span>
                                <span className="stat-value">{winner.Horas_trabajadas} hrs</span>
                            </div>
                            <div className="stat-box">
                                <span className="stat-label">Sueldo + Bono</span>
                                <span className="stat-value money">
                                    ${winner.Sueldo_mensual.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <Layout title="Dashboard de Desempeño">
            <div className="dashboard-container">
                
                {/* 1. BARRA DE FILTROS */}
                <div className="filters-card">
                    <div className="filter-group">
                        <label className="filter-label">Año del Reporte</label>
                        <InputNumber 
                            value={year} 
                            onValueChange={(e) => setYear(e.value || 0)} 
                            useGrouping={false} 
                            inputClassName="w-full"
                            style={{ width: '100%' }}
                        />
                    </div>
                    <div className="filter-group">
                        <label className="filter-label">Mes</label>
                        <Dropdown 
                            value={month} 
                            options={months} 
                            onChange={(e) => setMonth(e.value)} 
                            placeholder="Selecciona Mes" 
                            className="w-full"
                            style={{ width: '100%' }}
                        />
                    </div>
                    <Button 
                        label="Consultar Ranking" 
                        icon="pi pi-search" 
                        onClick={handleSearch} 
                        loading={loading} 
                        className="search-btn" 
                    />
                </div>

                {/* 2. CONTENIDO */}
                {loading ? (
                    // Skeleton Loading (Efecto de carga)
                    <div className="winner-section">
                        <Skeleton width="100%" height="300px" borderRadius="16px"></Skeleton>
                    </div>
                ) : employees.length > 0 ? (
                    <>
                        {/* GANADOR */}
                        {renderWinner()}

                        {/* RESTO DEL TOP 5 */}
                        <h3 className="honor-title">Cuadro de Honor (Top 5)</h3>
                        
                        <div className="cards-grid">
                            {employees.slice(1).map((emp, index) => (
                                <div key={index} className="employee-card">
                                    <div className="card-header">
                                        <Avatar 
                                            label={getInitials(emp.Nombre, emp.Apellido)} 
                                            shape="circle" 
                                            style={{ backgroundColor: '#f1f5f9', color: '#475569', fontWeight: 'bold' }}
                                        />
                                        <div>
                                            <div className="rank-tag">#{index + 2}</div>
                                            <div className="card-name">{emp.Nombre} {emp.Apellido}</div>
                                        </div>
                                    </div>
                                    
                                    <div className="card-stats">
                                        <div className="card-row">
                                            <span>Score</span>
                                            <span style={{ color: '#d97706' }}>{emp.Score}</span>
                                        </div>
                                        <div className="card-row">
                                            <span>H. Extras</span>
                                            <span>{emp.Horas_Extra} hrs</span>
                                        </div>
                                        <div className="card-row">
                                            <span>Sueldo</span>
                                            <span style={{ color: '#16a34a' }}>
                                                ${emp.Sueldo_mensual.toLocaleString('en-US', { minimumFractionDigits: 0 })}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>
                        <i className="pi pi-folder-open" style={{ fontSize: '3rem', marginBottom: '1rem' }}></i>
                        <p>No se encontraron registros para la fecha seleccionada.</p>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default HomePage;