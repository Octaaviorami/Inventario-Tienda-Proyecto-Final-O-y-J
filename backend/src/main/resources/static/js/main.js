// Lógica de login para el sistema de gestión de inventario
// Validación de credenciales y redirección según rol

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('login-form');
    const usernameInput = document.getElementById('login-username');
    const passwordInput = document.getElementById('login-password');
    const roleSelect = document.getElementById('login-rol');

    // Credenciales de demostración
    const credentials = {
        admin: {
            username: 'admin',
            password: 'admin123',
            role: 'admin',
            redirect: 'admin.html'
        },
        empleado: {
            username: 'empleado',
            password: 'empleado123',
            role: 'empleado',
            redirect: 'empleado.html'
        }
    };

    // Función para mostrar mensaje de error
    function showError(message) {
        alert(message);
    }

    // Función para mostrar mensaje de éxito
    function showSuccess(message) {
        alert(message);
    }

    // Función para validar credenciales
    function validateCredentials(username, password, role) {
        if (!username || !password || !role) {
            return { valid: false, message: 'Por favor, completa todos los campos y selecciona un rol.' };
        }

        const userCredential = credentials[role];
        if (!userCredential) {
            return { valid: false, message: 'Rol no válido.' };
        }

        if (username === userCredential.username && password === userCredential.password) {
            return { 
                valid: true, 
                message: `Bienvenido ${username}!`,
                redirect: userCredential.redirect
            };
        } else {
            return { 
                valid: false, 
                message: `Credenciales incorrectas para ${role === 'admin' ? 'administrador' : 'empleado'}.` 
            };
        }
    }

    // Event listener para el formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        const role = roleSelect.value;

        // Validar credenciales
        const result = validateCredentials(username, password, role);
        
        if (result.valid) {
            // Mostrar mensaje de éxito
            showSuccess(result.message);
            
            // Simular carga
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Iniciando sesión...';
            submitBtn.disabled = true;
            
            // Redirigir después de un breve delay
            setTimeout(() => {
                window.location.href = result.redirect;
            }, 1000);
        } else {
            showError(result.message);
        }
    });

    // Event listeners para mejorar la experiencia de usuario
    usernameInput.addEventListener('focus', function() {
        this.style.borderColor = '#007bff';
    });

    usernameInput.addEventListener('blur', function() {
        this.style.borderColor = '#ddd';
    });

    passwordInput.addEventListener('focus', function() {
        this.style.borderColor = '#007bff';
    });

    passwordInput.addEventListener('blur', function() {
        this.style.borderColor = '#ddd';
    });

    roleSelect.addEventListener('focus', function() {
        this.style.borderColor = '#007bff';
    });

    roleSelect.addEventListener('blur', function() {
        this.style.borderColor = '#ddd';
    });

    // Validación en tiempo real
    function validateField(field, minLength = 1) {
        const value = field.value.trim();
        const isValid = value.length >= minLength;
        
        if (isValid) {
            field.style.borderColor = '#28a745';
        } else {
            field.style.borderColor = '#dc3545';
        }
        
        return isValid;
    }

    usernameInput.addEventListener('input', function() {
        validateField(this, 3);
    });

    passwordInput.addEventListener('input', function() {
        validateField(this, 6);
    });

    // Función para limpiar formulario
    function clearForm() {
        form.reset();
        [usernameInput, passwordInput, roleSelect].forEach(field => {
            field.style.borderColor = '#ddd';
        });
    }

    // Agregar botón de limpiar si no existe
    if (!document.querySelector('.clear-btn')) {
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'clear-btn';
        clearBtn.textContent = 'Limpiar';
        clearBtn.style.cssText = `
            background: #6c757d;
            color: #fff;
            border: none;
            padding: 12px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            margin-top: 10px;
            width: 100%;
        `;
        
        clearBtn.addEventListener('click', clearForm);
        form.appendChild(clearBtn);
    }

    // Funcionalidad para mostrar/ocultar contraseña
    const togglePasswordBtn = document.createElement('button');
    togglePasswordBtn.type = 'button';
    togglePasswordBtn.innerHTML = '<i class="fas fa-eye"></i>';
    togglePasswordBtn.style.cssText = `
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%);
        background: none;
        border: none;
        color: #666;
        cursor: pointer;
        padding: 5px;
    `;
    
    const passwordContainer = document.createElement('div');
    passwordContainer.style.position = 'relative';
    passwordInput.parentNode.insertBefore(passwordContainer, passwordInput);
    passwordContainer.appendChild(passwordInput);
    passwordContainer.appendChild(togglePasswordBtn);
    
    togglePasswordBtn.addEventListener('click', function() {
        const type = passwordInput.type === 'password' ? 'text' : 'password';
        passwordInput.type = type;
        this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
    });
}); 