/**
 * Theme Toggle System
 * Handles light/dark mode switching with localStorage persistence
 */

class ThemeManager {
    constructor() {
        this.currentTheme = this.getStoredTheme() || 'light';
        this.themeToggle = null;
        this.init();
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupTheme());
        } else {
            this.setupTheme();
        }
    }

    setupTheme() {
        // Apply the stored theme immediately to prevent flash
        this.applyTheme(this.currentTheme);
        
        // Setup the toggle button
        this.setupToggleButton();
        
        // Listen for system theme changes
        this.setupSystemThemeListener();
    }

    setupToggleButton() {
        this.themeToggle = document.getElementById('themeToggle');
        
        if (this.themeToggle) {
            this.updateToggleIcon();
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
            
            // Add keyboard support
            this.themeToggle.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.toggleTheme();
                }
            });
            
            // Make it focusable
            this.themeToggle.setAttribute('tabindex', '0');
            this.themeToggle.setAttribute('role', 'button');
            this.themeToggle.setAttribute('aria-label', 'Toggle theme');
        }
    }

    setupSystemThemeListener() {
        // Listen for system theme changes
        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            mediaQuery.addEventListener('change', (e) => {
                // Only auto-switch if user hasn't manually set a preference
                if (!this.hasStoredTheme()) {
                    this.currentTheme = e.matches ? 'dark' : 'light';
                    this.applyTheme(this.currentTheme);
                    this.updateToggleIcon();
                }
            });
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(this.currentTheme);
        this.updateToggleIcon();
        this.storeTheme(this.currentTheme);
        this.animateToggle();
    }

    applyTheme(theme) {
        const root = document.documentElement;
        
        // Remove existing theme classes
        root.removeAttribute('data-theme');
        
        // Apply new theme
        if (theme === 'dark') {
            root.setAttribute('data-theme', 'dark');
        }
        
        // Update logo based on theme
        this.updateLogo(theme);
        
        // Update meta theme-color for mobile browsers
        this.updateMetaThemeColor(theme);
        
        // Dispatch custom event for other scripts
        window.dispatchEvent(new CustomEvent('themeChanged', {
            detail: { theme: theme }
        }));
    }

    updateLogo(theme) {
        // Find all logo images in the page
        const logoImages = document.querySelectorAll('.logo img, .footer-logo img, .card-header img');
        
        console.log(`🎨 Switching logos to ${theme} theme. Found ${logoImages.length} logo images.`);
        
        logoImages.forEach((img, index) => {
            // Check if this is a Madaar logo that should be switched
            if (img.src.includes('logo1.png') || img.src.includes('logo2.png') || 
                img.src.includes('Madaar-Logo-outlined.png')) {
                
                // Determine which logo to use based on theme
                const logoPath = theme === 'light' ? './IMAGES/logo2.png' : './IMAGES/logo1.png';
                
                console.log(`🔄 Logo ${index + 1}: Switching from ${img.src.split('/').pop()} to ${logoPath.split('/').pop()}`);
                
                // Store current dimensions to maintain them
                const currentWidth = img.style.width || img.getAttribute('width') || '32px';
                const currentHeight = img.style.height || img.getAttribute('height') || '32px';
                
                // Add smooth transition effect
                img.style.transition = 'opacity 0.3s ease';
                img.style.opacity = '0.7';
                
                // Change the logo after a brief delay for smooth transition
                setTimeout(() => {
                    img.src = logoPath;
                    img.alt = 'Madaar Logo';
                    img.style.width = currentWidth;
                    img.style.height = currentHeight;
                    img.style.opacity = '1';
                }, 150);
            }
        });
    }

    updateMetaThemeColor(theme) {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        
        // Set theme color based on current theme
        metaThemeColor.content = theme === 'dark' ? '#0a0e27' : '#ffffff';
    }

    updateToggleIcon() {
        if (this.themeToggle) {
            const icon = this.themeToggle.querySelector('.theme-icon');
            if (icon) {
                icon.textContent = this.currentTheme === 'light' ? '🌞' : '🌙';
            }
            
            // Update aria-label
            this.themeToggle.setAttribute('aria-label', 
                `Switch to ${this.currentTheme === 'light' ? 'dark' : 'light'} theme`);
        }
    }

    animateToggle() {
        if (this.themeToggle) {
            this.themeToggle.classList.add('rotating');
            
            // Remove animation class after animation completes
            setTimeout(() => {
                this.themeToggle.classList.remove('rotating');
            }, 600);
        }
    }

    getStoredTheme() {
        try {
            return localStorage.getItem('madaar-theme');
        } catch (e) {
            console.warn('Could not access localStorage:', e);
            return null;
        }
    }

    storeTheme(theme) {
        try {
            localStorage.setItem('madaar-theme', theme);
        } catch (e) {
            console.warn('Could not save theme to localStorage:', e);
        }
    }

    hasStoredTheme() {
        return this.getStoredTheme() !== null;
    }

    // Public method to get current theme
    getCurrentTheme() {
        return this.currentTheme;
    }

    // Public method to set theme programmatically
    setTheme(theme) {
        if (theme === 'light' || theme === 'dark') {
            this.currentTheme = theme;
            this.applyTheme(theme);
            this.updateToggleIcon();
            this.storeTheme(theme);
        }
    }
}

// Initialize theme manager
const themeManager = new ThemeManager();

// Export for use in other scripts
window.themeManager = themeManager;

// Add some utility functions for backward compatibility
window.toggleTheme = () => themeManager.toggleTheme();
window.setTheme = (theme) => themeManager.setTheme(theme);
window.getCurrentTheme = () => themeManager.getCurrentTheme();
