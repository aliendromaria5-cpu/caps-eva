document.addEventListener('DOMContentLoaded', () => {

     // Simular la cantidad de turnos disponibles (esto debería venir de una base de datos)
    const turnosDisponibles = {
        'Clínica Médica': 5,
        'Pediatría': 2,
        'Traumatología': 0,
        'Ginecología': 3,
        'Enfermería': 8,
        'Diagnóstico por Imagen': 1
    };

    // Función para mostrar los turnos disponibles en la página
    const mostrarTurnos = () => {
        const turnosElement = document.getElementById('turnosDisponibles');
        if (turnosElement) {
            let htmlContent = '<ul class="list-unstyled">';
            let hayTurnos = false;
            for (const especialidad in turnosDisponibles) {
                const cantidad = turnosDisponibles[especialidad];
                if (cantidad > 0) {
                    htmlContent += `<li><strong>${especialidad}:</strong> ${cantidad} turno(s) disponible(s)</li>`;
                    hayTurnos = true;
                }
            }
            htmlContent += '</ul>';

            if (hayTurnos) {
                turnosElement.innerHTML = htmlContent;
            } else {
                turnosElement.innerHTML = '<p>No hay turnos disponibles para el día de hoy. Por favor, intente nuevamente mañana.</p>';
            }
        }
    };

    mostrarTurnos();

    // Mostrar el mensaje de bienvenida
    const welcomeMessage = document.getElementById('welcome-message');
    if (welcomeMessage) {
        welcomeMessage.classList.remove('d-none');
        setTimeout(() => {
            welcomeMessage.classList.add('d-none');
        }, 5000); // Se oculta después de 5 segundos
    }

    // Datos de los profesionales médicos
    const medicos = [
        {
            especialidad: "Traumatología",
            nombre: "Dr. Simon Romero",
            matricula: "MN 12345",
            imagen: "simon.jpg",
            link: "medico_simon_romero.html"
        },
        {
            especialidad: "Clínica Médica",
            nombre: "Dr. De la Fuente Sergio",
            matricula: "MN 67890",
            imagen: "serguio.jpg",
            link: "medico_de_la_fuente.html"
        },
        {
            especialidad: "Pediatría",
            nombre: "Dra. Cristina López",
            matricula: "MN 11223",
            imagen: "cristina.jpg",
            link: "medico_cristina_lopez.html"
        },
        {
            especialidad: "Ginecología",
            nombre: "Dr. Pedro Quinto",
            matricula: "MN 44556",
            imagen: "pedro.jpg",
            link: "medico_pedro_quinto.html"
        },
        {
            especialidad: "Enfermería",
            nombre: "Dra. Maria Soto",
            matricula: "MP 77889",
            imagen: "maria.jpg",
            link: "medico_maria_soto.html"
        },
        {
            especialidad: "Diagnóstico por Imagen",
            nombre: "Lic. Juan Pérez",
            matricula: "MP 99001",
            imagen: "juan.jpg",
            link: "lic_juan_perez.html"
        }
    ];

    // Datos de los agentes sanitarios
    const agentes = [
        {
            nombre: "Ana Gomez",
            rol: "Agente Sanitaria",
            telefono: "11-2345-6789",
            imagen: "data:image/jpeg;base64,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"
        },
        {
            nombre: "Luis Fernandez",
            rol: "Agente Comunitario",
            telefono: "11-9876-5432",
            imagen: "https://plus.unsplash.com/premium_photo-1689539137236-b68e436248de?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHBlcnNvbmF8ZW58MHx8MHx8fDA%3D"
        }
    ];

    // Generar dinámicamente las tarjetas de especialidades en especialidades.html
    const especialidadesContainer = document.getElementById('especialidades-container');
    if (especialidadesContainer) {
        medicos.forEach(medico => {
            const especialidadCard = document.createElement('a');
            especialidadCard.className = 'col-md-6 col-lg-4 mb-4';
            especialidadCard.href = medico.link;
            especialidadCard.innerHTML = `
                <div class="card card-especialidad h-100">
                    <img src="${medico.imagen}" class="card-img-top" alt="Foto de ${medico.nombre}">
                    <div class="card-body text-center">
                        <h5 class="card-title">${medico.especialidad}</h5>
                        <p class="card-text">${medico.nombre}</p>
                    </div>
                </div>
            `;
            especialidadesContainer.appendChild(especialidadCard);
        });
    }

    // Generar dinámicamente las tarjetas de agentes sanitarios en equipo_sanitario.html
    const agentesContainer = document.getElementById('agentes-container');
    if (agentesContainer) {
        agentes.forEach(agente => {
            const agenteCard = document.createElement('div');
            agenteCard.className = 'col-md-6 col-lg-4 mb-4';
            agenteCard.innerHTML = `
                <div class="card card-agente text-center h-100">
                    <img src="${agente.imagen}" class="card-img-top" alt="Foto de ${agente.nombre}">
                    <div class="card-body">
                        <h5 class="card-title">${agente.nombre}</h5>
                        <p class="card-text"><strong>Rol:</strong> ${agente.rol}</p>
                        <p class="card-text"><strong>Teléfono:</strong> <a href="tel:${agente.telefono}">${agente.telefono}</a></p>
                    </div>
                </div>
            `;
            agentesContainer.appendChild(agenteCard);
        });
    }

});
document.addEventListener('DOMContentLoaded', () => {
    // ... (Mantén tu código existente para el modal de login y la alerta) ...

    const specialtySelect = document.getElementById('specialtySelect');
    const calendarContainer = document.getElementById('calendar-container');

    // Datos simulados de turnos disponibles por especialidad y día
    // En una aplicación real, esta data vendría de un servidor (backend)
    const mockTurnos = {
        'Clínica Médica': {
            '2025-09-17': { total: 10, ocupados: 5, horarios: ['09:00', '10:00', '11:00'] },
            '2025-09-18': { total: 10, ocupados: 10, horarios: [] }, // No disponible
            '2025-09-19': { total: 10, ocupados: 2, horarios: ['14:00', '15:00', '16:00', '17:00'] }
        },
        'Pediatría': {
            '2025-09-17': { total: 8, ocupados: 8, horarios: [] }, // No disponible
            '2025-09-18': { total: 8, ocupados: 3, horarios: ['08:30', '09:30', '10:30'] },
            '2025-09-20': { total: 8, ocupados: 0, horarios: ['13:00', '14:00', '15:00', '16:00'] }
        },
        'Traumatología': {
            '2025-09-21': { total: 5, ocupados: 0, horarios: ['09:00', '10:00', '11:00'] },
            '2025-09-22': { total: 5, ocupados: 5, horarios: [] } // No disponible
        },
        'Ginecología': {
            '2025-09-23': { total: 6, ocupados: 1, horarios: ['10:00', '11:00', '12:00'] }
        },
        'Enfermería': {
            '2025-09-17': { total: 20, ocupados: 12, horarios: ['08:00', '09:00', '10:00'] }
        }
    };

    // Función para renderizar el calendario
    const renderCalendar = (specialty) => {
        if (!specialty) {
            calendarContainer.innerHTML = '<p class="text-muted text-center mt-4">Por favor, selecciona una especialidad para ver la disponibilidad.</p>';
            return;
        }

        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth();
        const monthName = today.toLocaleString('es-ES', { month: 'long' });
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const firstDayOfWeek = new Date(year, month, 1).getDay();

        let calendarHtml = `
            <div class="calendar-header">
                <button class="btn btn-outline-secondary" disabled>&#8249;</button>
                <span>${monthName.charAt(0).toUpperCase() + monthName.slice(1)} ${year}</span>
                <button class="btn btn-outline-secondary" disabled>&#8250;</button>
            </div>
            <div class="calendar-grid">
                <span class="day-header">Lun</span>
                <span class="day-header">Mar</span>
                <span class="day-header">Mié</span>
                <span class="day-header">Jue</span>
                <span class="day-header">Vie</span>
                <span class="day-header">Sáb</span>
                <span class="day-header">Dom</span>
        `;

        // Días vacíos al inicio del mes
        for (let i = 0; i < (firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1); i++) {
            calendarHtml += `<div></div>`;
        }

        // Días del mes
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const dayOfWeek = new Date(year, month, day).getDay();
            const esFinDeSemana = (dayOfWeek === 0 || dayOfWeek === 6);

            const dayData = mockTurnos[specialty] ? mockTurnos[specialty][dateStr] : null;
            const turnosDisponibles = dayData ? dayData.total - dayData.ocupados : 0;
            const isAvailable = turnosDisponibles > 0;
            
            const cellClass = isAvailable ? 'available' : 'unavailable';
            const isToday = today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
            const todayClass = isToday ? 'today' : '';
            const weekendClass = esFinDeSemana ? 'weekend' : '';

            calendarHtml += `
                <div class="day-cell ${cellClass} ${todayClass} ${weekendClass}" data-date="${dateStr}" data-specialty="${specialty}" data-available="${isAvailable}">
                    <span>${day}</span>
                    <div class="day-info">
                        ${isAvailable ? `(${turnosDisponibles} turnos)` : '(No disponible)'}
                    </div>
                </div>
            `;
        }

        calendarHtml += '</div>';
        calendarContainer.innerHTML = calendarHtml;
        addCalendarEventListeners();
    };

    // Agregar event listeners a las celdas del calendario
    const addCalendarEventListeners = () => {
        document.querySelectorAll('.day-cell.available').forEach(cell => {
            cell.addEventListener('click', (event) => {
                const date = event.currentTarget.dataset.date;
                const specialty = event.currentTarget.dataset.specialty;
                showScheduleModal(specialty, date);
            });
        });
    };

    // Función para mostrar los horarios de un día específico
    const showScheduleModal = (specialty, date) => {
        const dayData = mockTurnos[specialty] ? mockTurnos[specialty][date] : null;
        if (!dayData) return;

        const scheduleModalBody = document.createElement('div');
        scheduleModalBody.className = 'modal-body schedule-modal-content';
        
        let scheduleHtml = `<p>Horarios disponibles para ${specialty} el día ${date}:</p>`;
        scheduleHtml += '<ul class="schedule-list">';
        
        // Simulación de horarios disponibles y ocupados
        const allHours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
        const occupiedHours = dayData.horarios;
        
        allHours.forEach(hour => {
            const isAvailable = occupiedHours.includes(hour);
            scheduleHtml += `
                <li class="schedule-item ${isAvailable ? 'available' : 'unavailable'}">
                    <span>${hour}</span>
                    <button class="btn btn-sm ${isAvailable ? 'btn-success' : 'btn-danger'}" ${isAvailable ? '' : 'disabled'}>
                        ${isAvailable ? 'Reservar' : 'Ocupado'}
                    </button>
                </li>
            `;
        });
        
        scheduleHtml += '</ul>';
        scheduleModalBody.innerHTML = scheduleHtml;

        const modalDialog = document.createElement('div');
        modalDialog.className = 'modal-dialog';
        modalDialog.appendChild(scheduleModalBody);

        const modal = new bootstrap.Modal(document.getElementById('calendarModal'));
        modal.show();

        document.getElementById('calendarModal').querySelector('.modal-body').innerHTML = scheduleModalBody.innerHTML;
    };


    // Event listener para el cambio de especialidad
    specialtySelect.addEventListener('change', (event) => {
        const selectedSpecialty = event.target.value;
        renderCalendar(selectedSpecialty);
    });

    // Renderizar el calendario al abrir la modal
    document.getElementById('calendarModal').addEventListener('show.bs.modal', () => {
        const selectedSpecialty = specialtySelect.value;
        renderCalendar(selectedSpecialty);
    });


});
