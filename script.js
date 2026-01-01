// تطبيق توليد تناسقات الألوان - يعمل بدون إنترنت

document.addEventListener('DOMContentLoaded', function() {
    // عناصر DOM
    const colorInput = document.getElementById('colorInput');
    const colorPicker = document.getElementById('colorPicker');
    const colorPreview = document.getElementById('colorPreview');
    const generateBtn = document.getElementById('generateBtn');
    const selectedColorBox = document.getElementById('selectedColorBox');
    const hexCode = document.getElementById('hexCode');
    const rgbCode = document.getElementById('rgbCode');
    const hslCode = document.getElementById('hslCode');
    
    // أقسام التناسقات
    const monochromatic = document.getElementById('monochromatic');
    const complementary = document.getElementById('complementary');
    const triadic = document.getElementById('triadic');
    const tetradic = document.getElementById('tetradic');
    const analogous = document.getElementById('analogous');
    
    // أزرار النسخ
    const copyHexBtn = document.getElementById('copyHex');
    const copyRGBBtn = document.getElementById('copyRGB');
    const copyAllBtn = document.getElementById('copyAll');
    const notification = document.getElementById('notification');
    
    // لوحات الألوان الجاهزة
    const presetPalettes = document.querySelectorAll('.preset-palette');
    
    // الحالة الحالية للون
    let currentColor = '#4a6fa5';
    let currentColorObj = hexToHSL(currentColor);
    
    // تهيئة التطبيق
    function initApp() {
        // تحديث معاينة اللون
        updateColorPreview();
        
        // توليد التناسقات الأولية
        generateColorHarmonies();
        
        // إضافة مستمعي الأحداث
        setupEventListeners();
    }
    
    // إعداد مستمعي الأحداث
    function setupEventListeners() {
        // عند تغيير اللون في حقل النص
        colorInput.addEventListener('input', function() {
            const color = parseColor(colorInput.value);
            if (color) {
                currentColor = color;
                colorPicker.value = color;
                updateColorPreview();
                generateColorHarmonies();
            }
        });
        
        // عند تغيير اللون في منتقي الألوان
        colorPicker.addEventListener('input', function() {
            currentColor = colorPicker.value;
            colorInput.value = currentColor;
            updateColorPreview();
            generateColorHarmonies();
        });
        
        // زر التوليد
        generateBtn.addEventListener('click', function() {
            const color = parseColor(colorInput.value);
            if (color) {
                currentColor = color;
                colorPicker.value = color;
                updateColorPreview();
                generateColorHarmonies();
            } else {
                showNotification('الرجاء إدخال لون صالح (HEX, RGB, أو اسم لون)', 'error');
            }
        });
        
        // أزرار النسخ
        copyHexBtn.addEventListener('click', copyHexCodes);
        copyRGBBtn.addEventListener('click', copyRGBCodes);
        copyAllBtn.addEventListener('click', copyAllCodes);
        
        // لوحات الألوان الجاهزة
        presetPalettes.forEach(palette => {
            palette.addEventListener('click', function() {
                const colors = this.getAttribute('data-colors').split(',');
                // استخدام أول لون في اللوحة
                currentColor = colors[0];
                colorInput.value = currentColor;
                colorPicker.value = currentColor;
                updateColorPreview();
                generateColorHarmonies();
                showNotification('تم تحميل لوحة الألوان', 'success');
            });
        });
    }
    
    // تحديث معاينة اللون
    function updateColorPreview() {
        colorPreview.style.backgroundColor = currentColor;
        selectedColorBox.style.backgroundColor = currentColor;
        
        // تحديث معلومات اللون
        const rgb = hexToRGB(currentColor);
        const hsl = hexToHSL(currentColor);
        currentColorObj = hsl;
        
        hexCode.textContent = `HEX: ${currentColor.toUpperCase()}`;
        rgbCode.textContent = `RGB: ${rgb.r}, ${rgb.g}, ${rgb.b}`;
        hslCode.textContent = `HSL: ${Math.round(hsl.h)}°, ${Math.round(hsl.s)}%, ${Math.round(hsl.l)}%`;
    }
    
    // تحويل قيم الألوان
    function hexToRGB(hex) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return { r, g, b };
    }
    
    function hexToHSL(hex) {
        let { r, g, b } = hexToRGB(hex);
        
        r /= 255;
        g /= 255;
        b /= 255;
        
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;
        
        if (max === min) {
            h = s = 0; // لون محايد
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            
            h /= 6;
        }
        
        return {
            h: h * 360,
            s: s * 100,
            l: l * 100
        };
    }
    
    function HSLToHex(h, s, l) {
        h /= 360;
        s /= 100;
        l /= 100;
        
        let r, g, b;
        
        if (s === 0) {
            r = g = b = l; // لون محايد
        } else {
            const hue2rgb = (p, q, t) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1/6) return p + (q - p) * 6 * t;
                if (t < 1/2) return q;
                if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                return p;
            };
            
            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            
            r = hue2rgb(p, q, h + 1/3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1/3);
        }
        
        const toHex = x => {
            const hex = Math.round(x * 255).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        };
        
        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    }
    
    // تحليل ألوان من نصوص مختلفة
    function parseColor(colorStr) {
        colorStr = colorStr.trim().toLowerCase();
        
        // إذا كان hex
        if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(colorStr)) {
            if (colorStr.length === 4) { // #RGB
                const r = colorStr[1];
                const g = colorStr[2];
                const b = colorStr[3];
                return `#${r}${r}${g}${g}${b}${b}`;
            }
            return colorStr;
        }
        
        // إذا كان rgb
        const rgbMatch = colorStr.match(/rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/);
        if (rgbMatch) {
            const r = parseInt(rgbMatch[1]);
            const g = parseInt(rgbMatch[2]);
            const b = parseInt(rgbMatch[3]);
            return rgbToHex(r, g, b);
        }
        
        // أسماء الألوان الشائعة
        const colorNames = {
            'red': '#ff0000',
            'green': '#00ff00',
            'blue': '#0000ff',
            'yellow': '#ffff00',
            'orange': '#ffa500',
            'purple': '#800080',
            'pink': '#ffc0cb',
            'brown': '#a52a2a',
            'black': '#000000',
            'white': '#ffffff',
            'gray': '#808080',
            'cyan': '#00ffff',
            'magenta': '#ff00ff',
            'gold': '#ffd700',
            'silver': '#c0c0c0'
        };
        
        if (colorNames[colorStr]) {
            return colorNames[colorStr];
        }
        
        return null;
    }
    
    function rgbToHex(r, g, b) {
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }
    
    // توليد تناسقات الألوان
    function generateColorHarmonies() {
        const hsl = currentColorObj;
        
        // أحادي اللون
        generateMonochromatic(hsl);
        
        // ثنائي متناسق
        generateComplementary(hsl);
        
        // ثلاثي متناسق
        generateTriadic(hsl);
        
        // رباعي متناسق
        generateTetradic(hsl);
        
        // متناسق متجاور
        generateAnalogous(hsl);
    }
    
    function generateMonochromatic(hsl) {
        monochromatic.innerHTML = '';
        const colors = [];
        
        for (let i = 0; i < 5; i++) {
            const light = 20 + (i * 15);
            const color = HSLToHex(hsl.h, hsl.s, light);
            colors.push(color);
        }
        
        displayColors(colors, monochromatic);
    }
    
    function generateComplementary(hsl) {
        complementary.innerHTML = '';
        const colors = [];
        
        // اللون الأساسي
        colors.push(HSLToHex(hsl.h, hsl.s, hsl.l));
        
        // اللون المكمل
        const compHue = (hsl.h + 180) % 360;
        colors.push(HSLToHex(compHue, hsl.s, hsl.l));
        
        displayColors(colors, complementary);
    }
    
    function generateTriadic(hsl) {
        triadic.innerHTML = '';
        const colors = [];
        
        colors.push(HSLToHex(hsl.h, hsl.s, hsl.l));
        
        // اللون الثاني في الثلاثي
        const hue2 = (hsl.h + 120) % 360;
        colors.push(HSLToHex(hue2, hsl.s, hsl.l));
        
        // اللون الثالث في الثلاثي
        const hue3 = (hsl.h + 240) % 360;
        colors.push(HSLToHex(hue3, hsl.s, hsl.l));
        
        displayColors(colors, triadic);
    }
    
    function generateTetradic(hsl) {
        tetradic.innerHTML = '';
        const colors = [];
        
        colors.push(HSLToHex(hsl.h, hsl.s, hsl.l));
        
        // الألوان الثلاثة الأخرى
        const hue2 = (hsl.h + 90) % 360;
        const hue3 = (hsl.h + 180) % 360;
        const hue4 = (hsl.h + 270) % 360;
        
        colors.push(HSLToHex(hue2, hsl.s, hsl.l));
        colors.push(HSLToHex(hue3, hsl.s, hsl.l));
        colors.push(HSLToHex(hue4, hsl.s, hsl.l));
        
        displayColors(colors, tetradic);
    }
    
    function generateAnalogous(hsl) {
        analogous.innerHTML = '';
        const colors = [];
        
        // توليد 5 ألوان متجاورة
        for (let i = -2; i <= 2; i++) {
            const hue = (hsl.h + (i * 30) + 360) % 360;
            colors.push(HSLToHex(hue, hsl.s, hsl.l));
        }
        
        displayColors(colors, analogous);
    }
    
    // عرض الألوان في القسم المحدد
    function displayColors(colors, container) {
        colors.forEach(color => {
            const colorItem = document.createElement('div');
            colorItem.className = 'color-item';
            colorItem.style.backgroundColor = color;
            
            const rgb = hexToRGB(color);
            const textColor = (rgb.r * 0.299 + rgb.g * 0.587 + rgb.b * 0.114) > 150 ? '#000' : '#fff';
            colorItem.style.color = textColor;
            
            colorItem.innerHTML = `
                <div>${color.toUpperCase()}</div>
                <small>RGB: ${rgb.r}, ${rgb.g}, ${rgb.b}</small>
            `;
            
            // نسخ اللون عند النقر
            colorItem.addEventListener('click', function() {
                navigator.clipboard.writeText(color)
                    .then(() => showNotification(`تم نسخ ${color.toUpperCase()}`, 'success'))
                    .catch(err => showNotification('فشل النسخ', 'error'));
            });
            
            container.appendChild(colorItem);
        });
    }
    
    // وظائف النسخ
    function copyHexCodes() {
        let hexCodes = [currentColor];
        
        // جمع الألوان من جميع التناسقات
        document.querySelectorAll('.color-item').forEach(item => {
            const color = item.style.backgroundColor;
            if (color) {
                const rgb = color.match(/\d+/g);
                if (rgb) {
                    const hex = rgbToHex(parseInt(rgb[0]), parseInt(rgb[1]), parseInt(rgb[2]));
                    hexCodes.push(hex);
                }
            }
        });
        
        // إزالة التكرارات
        hexCodes = [...new Set(hexCodes)];
        const text = hexCodes.join('\n');
        
        navigator.clipboard.writeText(text)
            .then(() => showNotification('تم نسخ جميع أكواد HEX', 'success'))
            .catch(err => showNotification('فشل النسخ', 'error'));
    }
    
    function copyRGBCodes() {
        let rgbCodes = [];
        
        // إضافة اللون الحالي
        const currentRGB = hexToRGB(currentColor);
        rgbCodes.push(`RGB(${currentRGB.r}, ${currentRGB.g}, ${currentRGB.b})`);
        
        // جمع الألوان من جميع التناسقات
        document.querySelectorAll('.color-item').forEach(item => {
            const color = item.style.backgroundColor;
            if (color) {
                const rgb = color.match(/\d+/g);
                if (rgb) {
                    rgbCodes.push(`RGB(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`);
                }
            }
        });
        
        // إزالة التكرارات
        rgbCodes = [...new Set(rgbCodes)];
        const text = rgbCodes.join('\n');
        
        navigator.clipboard.writeText(text)
            .then(() => showNotification('تم نسخ جميع أكواد RGB', 'success'))
            .catch(err => showNotification('فشل النسخ', 'error'));
    }
    
    function copyAllCodes() {
        let allCodes = [`اللون الأساسي: ${currentColor.toUpperCase()}\n`];
        
        // إضافة معلومات اللون الأساسي
        const rgb = hexToRGB(currentColor);
        const hsl = hexToHSL(currentColor);
        allCodes.push(`HEX: ${currentColor.toUpperCase()}`);
        allCodes.push(`RGB: ${rgb.r}, ${rgb.g}, ${rgb.b}`);
        allCodes.push(`HSL: ${Math.round(hsl.h)}°, ${Math.round(hsl.s)}%, ${Math.round(hsl.l)}%`);
        allCodes.push('\n--- تناسقات الألوان ---\n');
        
        // إضافة الألوان حسب الأقسام
        const sections = ['أحادي اللون', 'ثنائي متناسق', 'ثلاثي متناسق', 'رباعي متناسق', 'متناسق متجاور'];
        const containers = [monochromatic, complementary, triadic, tetradic, analogous];
        
        for (let i = 0; i < sections.length; i++) {
            allCodes.push(`\n${sections[i]}:`);
            const colors = [];
            
            containers[i].querySelectorAll('.color-item').forEach(item => {
                const color = item.style.backgroundColor;
                if (color) {
                    const rgb = color.match(/\d+/g);
                    if (rgb) {
                        const hex = rgbToHex(parseInt(rgb[0]), parseInt(rgb[1]), parseInt(rgb[2]));
                        colors.push(hex.toUpperCase());
                    }
                }
            });
            
            allCodes.push(colors.join(', '));
        }
        
        const text = allCodes.join('\n');
        
        navigator.clipboard.writeText(text)
            .then(() => showNotification('تم نسخ جميع معلومات الألوان', 'success'))
            .catch(err => showNotification('فشل النسخ', 'error'));
    }
    
    // عرض الإشعارات
    function showNotification(message, type) {
        notification.textContent = message;
        notification.style.display = 'block';
        
        if (type === 'success') {
            notification.style.backgroundColor = '#28a745';
        } else if (type === 'error') {
            notification.style.backgroundColor = '#dc3545';
        }
        
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }
    
    // بدء التطبيق
    initApp();
});