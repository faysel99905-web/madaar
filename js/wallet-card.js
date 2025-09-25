// Apple Wallet ID Card Generator
document.addEventListener('DOMContentLoaded', function() {
    // Initialize form handling
    initWalletForm();
    
    // Initialize real-time preview
    initLivePreview();
});

// Initialize wallet form
function initWalletForm() {
    const form = document.getElementById('walletForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            generateWalletCard();
        });
    }
}

// Initialize live preview
function initLivePreview() {
    const nameInput = document.getElementById('memberName');
    const idInput = document.getElementById('memberId');
    const majorInput = document.getElementById('memberMajor');
    
    if (nameInput) {
        nameInput.addEventListener('input', updatePreview);
    }
    if (idInput) {
        idInput.addEventListener('input', updatePreview);
    }
    if (majorInput) {
        majorInput.addEventListener('change', updatePreview);
    }
}

// Update preview in real-time
function updatePreview() {
    const name = document.getElementById('memberName').value || 'MEMBER NAME';
    const id = document.getElementById('memberId').value || 'University ID';
    const major = document.getElementById('memberMajor').value || 'Major';
    
    document.getElementById('previewName').textContent = name;
    document.getElementById('previewId').textContent = id;
    document.getElementById('previewMajor').textContent = major;
    
    // Generate QR code for the member data
    generateQRCode(name, id, major);
}

// Generate QR Code
function generateQRCode(name, id, major) {
    const qrContainer = document.getElementById('qrCode');
    if (qrContainer) {
        // Create member data string
        const memberData = `MADAAR:${name}:${id}:${major}:${new Date().getFullYear()}`;
        
        // For demo purposes, we'll show a placeholder
        // In a real implementation, you'd use a QR code library
        qrContainer.innerHTML = `
            <div class="qr-code-content">
                <i class="fas fa-qrcode"></i>
                <p>QR Code</p>
                <small>${memberData.substring(0, 20)}...</small>
            </div>
        `;
    }
}

// Generate Wallet Card
function generateWalletCard() {
    const name = document.getElementById('memberName').value;
    const id = document.getElementById('memberId').value;
    const email = document.getElementById('memberEmail').value;
    const major = document.getElementById('memberMajor').value;
    
    if (!name || !id || !email || !major) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Show loading state
    showLoading();
    
    // Simulate API call
    setTimeout(() => {
        hideLoading();
        
        // Create the wallet pass data
        const passData = createWalletPassData(name, id, email, major);
        
        // Download the pass
        downloadWalletPass(passData);
        
        showNotification('Wallet card generated successfully!', 'success');
    }, 2000);
}

// Create Wallet Pass Data with proper Apple Wallet specifications
function createWalletPassData(name, id, email, major) {
    const currentYear = new Date().getFullYear();
    const memberSince = new Date().getFullYear();
    
    return {
        formatVersion: 1,
        passTypeIdentifier: "pass.com.madaar.membership",
        serialNumber: `MADAAR-${id}-${Date.now()}`,
        teamIdentifier: "MADAAR2025",
        organizationName: "Madaar Student Club",
        description: "Madaar Membership Card",
        logoText: "Madaar",
        backgroundColor: "rgb(10, 10, 42)",
        foregroundColor: "rgb(255, 255, 255)",
        labelColor: "rgb(255, 255, 255)",
        // Apple Wallet Pass Image Specifications
        images: {
            // Icon.png - App icon shown in Wallet (mandatory)
            icon: {
                "1x": "icon-29x29.png",    // 29×29px
                "2x": "icon-58x58.png",    // 58×58px  
                "3x": "icon-87x87.png"     // 87×87px
            },
            // Logo.png - Brand logo at the top (mandatory)
            logo: {
                "1x": "logo-160x50.png",   // 160×50px
                "2x": "logo-320x100.png",  // 320×100px
                "3x": "logo-480x150.png"   // 480×150px
            },
            // Background.png - Optional background
            background: {
                "1x": "background-180x220.png",  // 180×220px
                "2x": "background-360x440.png",  // 360×440px
                "3x": "background-540x660.png"   // 540×660px
            },
            // Strip.png - Used in event/store cards
            strip: {
                "2x": "strip-375x123.png",      // 375×123px
                "3x": "strip-1125x369.png"      // 1125×369px
            },
            // Thumbnail.png - Small image shown in notifications
            thumbnail: {
                "1x": "thumbnail-90x90.png",    // 90×90px
                "2x": "thumbnail-180x180.png",  // 180×180px
                "3x": "thumbnail-270x270.png"   // 270×270px
            }
        },
        generic: {
            primaryFields: [
                {
                    key: "member",
                    label: "MEMBER",
                    value: name
                }
            ],
            secondaryFields: [
                {
                    key: "id",
                    label: "UNIVERSITY ID",
                    value: id
                },
                {
                    key: "major",
                    label: "MAJOR",
                    value: major
                }
            ],
            auxiliaryFields: [
                {
                    key: "memberSince",
                    label: "MEMBER SINCE",
                    value: memberSince
                },
                {
                    key: "status",
                    label: "STATUS",
                    value: "ACTIVE"
                }
            ]
        },
        barcodes: [
            {
                format: "PKBarcodeFormatQR",
                message: `MADAAR:${name}:${id}:${major}:${currentYear}`,
                messageEncoding: "iso-8859-1"
            }
        ]
    };
}

// Generate Apple Wallet Pass Images with proper measurements
function generateWalletPassImages() {
    const imageSpecs = {
        icon: [
            { name: "icon-29x29.png", width: 29, height: 29 },
            { name: "icon-58x58.png", width: 58, height: 58 },
            { name: "icon-87x87.png", width: 87, height: 87 }
        ],
        logo: [
            { name: "logo-160x50.png", width: 160, height: 50 },
            { name: "logo-320x100.png", width: 320, height: 100 },
            { name: "logo-480x150.png", width: 480, height: 150 }
        ],
        background: [
            { name: "background-180x220.png", width: 180, height: 220 },
            { name: "background-360x440.png", width: 360, height: 440 },
            { name: "background-540x660.png", width: 540, height: 660 }
        ],
        strip: [
            { name: "strip-375x123.png", width: 375, height: 123 },
            { name: "strip-1125x369.png", width: 1125, height: 369 }
        ],
        thumbnail: [
            { name: "thumbnail-90x90.png", width: 90, height: 90 },
            { name: "thumbnail-180x180.png", width: 180, height: 180 },
            { name: "thumbnail-270x270.png", width: 270, height: 270 }
        ]
    };
    
    return imageSpecs;
}

// Download Wallet Pass with proper Apple Wallet structure
function downloadWalletPass(passData) {
    // Generate the complete pass package
    const passPackage = createPassPackage(passData);
    
    // Create a zip-like structure for the .pkpass file
    const zip = new JSZip();
    
    // Add pass.json
    zip.file("pass.json", JSON.stringify(passData, null, 2));
    
    // Add manifest.json (required for Apple Wallet)
    const manifest = generateManifest(passData);
    zip.file("manifest.json", JSON.stringify(manifest, null, 2));
    
    // Add signature (placeholder - in production, this would be signed)
    zip.file("signature", "PLACEHOLDER_SIGNATURE");
    
    // Generate and add images
    const imageSpecs = generateWalletPassImages();
    Object.keys(imageSpecs).forEach(category => {
        imageSpecs[category].forEach(spec => {
            // Create a placeholder image (in production, generate actual images)
            const canvas = document.createElement('canvas');
            canvas.width = spec.width;
            canvas.height = spec.height;
            const ctx = canvas.getContext('2d');
            
            // Draw placeholder
            ctx.fillStyle = '#0A0A2A';
            ctx.fillRect(0, 0, spec.width, spec.height);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`${spec.name}`, spec.width/2, spec.height/2);
            
            // Convert to blob and add to zip
            canvas.toBlob(blob => {
                zip.file(spec.name, blob);
            });
        });
    });
    
    // Generate and download the .pkpass file
    zip.generateAsync({type: "blob"}).then(content => {
        const url = window.URL.createObjectURL(content);
        const a = document.createElement('a');
        a.href = url;
        a.download = `madaar-membership-${Date.now()}.pkpass`;
        
        document.body.appendChild(a);
        a.click();
        
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    });
}

// Create complete pass package
function createPassPackage(passData) {
    return {
        pass: passData,
        images: generateWalletPassImages(),
        manifest: generateManifest(passData)
    };
}

// Generate manifest for Apple Wallet
function generateManifest(passData) {
    const manifest = {};
    
    // Add pass.json hash
    manifest["pass.json"] = "PLACEHOLDER_HASH";
    
    // Add image hashes (in production, calculate actual SHA1 hashes)
    const imageSpecs = generateWalletPassImages();
    Object.keys(imageSpecs).forEach(category => {
        imageSpecs[category].forEach(spec => {
            manifest[spec.name] = "PLACEHOLDER_HASH";
        });
    });
    
    return manifest;
}

// Show Instructions
function showInstructions() {
    const instructionsSection = document.getElementById('instructionsSection');
    if (instructionsSection) {
        instructionsSection.style.display = 'block';
        instructionsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Show Loading State
function showLoading() {
    const submitButton = document.querySelector('#walletForm button[type="submit"]');
    if (submitButton) {
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
        submitButton.disabled = true;
    }
}

// Hide Loading State
function hideLoading() {
    const submitButton = document.querySelector('#walletForm button[type="submit"]');
    if (submitButton) {
        submitButton.innerHTML = 'Generate Card';
        submitButton.disabled = false;
    }
}

// Show Notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Hide notification after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Add CSS for notifications
const notificationStyles = `
<style>
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: rgba(10, 10, 42, 0.95);
    backdrop-filter: blur(15px);
    border: 1px solid rgba(0, 123, 255, 0.3);
    border-radius: 12px;
    padding: 1rem 1.5rem;
    color: #FFFFFF;
    z-index: 10000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    max-width: 400px;
}

.notification.show {
    transform: translateX(0);
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.notification-success {
    border-color: rgba(40, 167, 69, 0.3);
}

.notification-error {
    border-color: rgba(220, 53, 69, 0.3);
}

.notification i {
    font-size: 1.2rem;
}

.notification-success i {
    color: #28a745;
}

.notification-error i {
    color: #dc3545;
}

.notification-info i {
    color: #007BFF;
}
</style>
`;

// Inject notification styles
document.head.insertAdjacentHTML('beforeend', notificationStyles);
