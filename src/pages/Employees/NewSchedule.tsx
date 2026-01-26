import { Controller, type UseFormReturn } from "react-hook-form";
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Calendar } from 'primereact/calendar';
import { classNames } from 'primereact/utils';
import type { AssingSchedule } from "../../hooks/admin/seasonsAndSchedule/schedule";
import '../../styles/scheduleForm.css';

interface ScheduleFormProps {
    hookForm: UseFormReturn<AssingSchedule>;
    onSubmit: () => void;
    loading: boolean;
    onCancel: () => void;
}

export const ScheduleForm = ({ hookForm, onSubmit, loading, onCancel }: ScheduleFormProps) => {
    const { control, formState: { errors } } = hookForm;

    const getFormErrorMessage = (name: keyof AssingSchedule) => {
        return errors[name] ? <small className="p-error block mt-1 text-red-500">{errors[name]?.message}</small> : null;
    };

    return (
        <form onSubmit={onSubmit} className="schedule-form">
            <div className="form-section">
                <h3 className="section-header">
                    <i className="pi pi-user header-icon"></i>
                    Datos del Empleado
                </h3>
                
                <div className="form-grid">
                    <div className="field-container" style={{ gridColumn: '1 / -1' }}>
                        <label htmlFor="Cedula_empleado" className="field-label">Cédula del Empleado</label>
                        <Controller
                            name="Cedula_empleado"
                            control={control}
                            rules={{ required: 'La cédula es obligatoria' }}
                            render={({ field, fieldState }) => (
                                <InputText
                                    id={field.name}
                                    {...field}
                                    className={classNames('full-width', { 'p-invalid': fieldState.invalid })}
                                    placeholder="Ingrese la cédula"
                                />
                            )}
                        />
                        {getFormErrorMessage('Cedula_empleado')}
                    </div>
                    <div className="field-container">
                        <label htmlFor="Fecha_inicio" className="field-label">Fecha Inicio</label>
                        <Controller
                            name="Fecha_inicio"
                            control={control}
                            rules={{ required: 'La fecha de inicio es requerida' }}
                            render={({ field }) => (
                                <Calendar
                                    id={field.name}
                                    value={field.value ? new Date(field.value) : null}
                                    onChange={(e) => field.onChange(e.value)}
                                    dateFormat="yy-mm-dd"
                                    showIcon
                                    className="full-width"
                                    placeholder="Selecciona fecha inicio"
                                />
                            )}
                        />
                        {getFormErrorMessage('Fecha_inicio')}
                    </div>
                    <div className="field-container">
                        <label htmlFor="Fecha_final" className="field-label">Fecha Final</label>
                        <Controller
                            name="Fecha_final"
                            control={control}
                            rules={{ required: 'La fecha final es requerida' }}
                            render={({ field }) => (
                                <Calendar
                                    id={field.name}
                                    value={field.value ? new Date(field.value) : null}
                                    onChange={(e) => field.onChange(e.value)}
                                    dateFormat="yy-mm-dd"
                                    showIcon
                                    className="full-width"
                                    placeholder="Selecciona fecha fin"
                                />
                            )}
                        />
                        {getFormErrorMessage('Fecha_final')}
                    </div>
                </div>
            </div>
            <div className="form-section">
                <h3 className="section-header">
                    <i className="pi pi-clock header-icon"></i>
                    Horario Semanal (Horas)
                </h3>

                <div className="schedule-grid">
                    {['lunes', 'martes', 'miercoles', 'jueves', 'viernes'].map((dia) => {
                        const fieldName = `Horas_${dia}` as keyof AssingSchedule;
                        return (
                            <div key={dia} className="field-container">
                                <label htmlFor={fieldName} className="field-label">{dia}</label>
                                <Controller
                                    name={fieldName}
                                    control={control}
                                    rules={{ required: true, min: 0, max: 24 }}
                                    render={({ field }) => (
                                        <InputNumber
                                            id={field.name}
                                            value={field.value as number}
                                            onValueChange={(e) => field.onChange(e.value)}
                                            mode="decimal"
                                            showButtons
                                            min={0}
                                            max={24}
                                            suffix=" hrs"
                                            className="full-width"
                                            inputClassName="full-width" 
                                            buttonLayout="horizontal" 
                                            decrementButtonClassName="p-button-secondary"
                                            incrementButtonClassName="p-button-secondary"
                                        />
                                    )}
                                />
                                {getFormErrorMessage(fieldName)}
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="form-actions">
                <Button
                    label="Cancelar"
                    icon="pi pi-times"
                    type="button"
                    onClick={onCancel}
                    className="p-button-text btn-secondary" 
                />
                <Button
                    label="Guardar Horario"
                    icon="pi pi-check"
                    type="submit"
                    loading={loading}
                    disabled={loading}
                    className="btn-primary"
                />
            </div>
        </form>
    );
};