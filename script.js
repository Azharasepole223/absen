 let absensiData = [];

        function handleAbsensi(status) {
            const nama = document.getElementById('nama').value.trim();
            const nip = document.getElementById('nip').value.trim();

            if (!nama || !nip) {
                showToast('Mohon lengkapi semua field!', false);
                return;
            }

            // Validasi NIP yang sama pada hari yang sama
            const today = new Date().toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'long',
                year: 'numeric'
            });

            const nipExists = absensiData.some(data => 
                data.nip === nip && 
                data.tanggal === today && 
                data.status === status
            );

            if (nipExists) {
                showToast(`NIP ${nip} sudah melakukan ${status} hari ini!`, false);
                return;
            }

            const now = new Date();
            const tanggal = now.toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'long',
                year: 'numeric'
            });
            const waktu = now.toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });

            const dataAbsensi = {
                nama: nama,
                nip: nip,
                status: status,
                tanggal: tanggal,
                waktu: waktu
            };

            absensiData.unshift(dataAbsensi);
            updateTable();
            showToast(`${status} berhasil untuk ${nama}`, true);

            document.getElementById('nama').value = '';
            document.getElementById('nip').value = '';
        }

        function updateTable() {
            const tableBody = document.getElementById('tableBody');
            
            if (absensiData.length === 0) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="5" class="empty-state">
                            Belum ada data absensi
                        </td>
                    </tr>
                `;
                return;
            }

            tableBody.innerHTML = absensiData.map(data => `
                <tr>
                    <td>${data.nama}</td>
                    <td>${data.nip}</td>
                    <td>
                        <span class="status-badge ${data.status === 'Check In' ? 'status-checkin' : 'status-checkout'}">
                            ${data.status}
                        </span>
                    </td>
                    <td>${data.tanggal}</td>
                    <td>${data.waktu}</td>
                </tr>
            `).join('');
        }

        function showToast(message, isSuccess) {
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toastMessage');
            const toastIcon = document.querySelector('.toast-icon');
            
            // Reset classes
            toast.classList.remove('error');
            toastIcon.classList.remove('error');
            
            // Set styling based on success or error
            if (!isSuccess) {
                toast.classList.add('error');
                toastIcon.classList.add('error');
                toastIcon.textContent = '✕';
            } else {
                toastIcon.textContent = '✓';
            }
            
            toastMessage.textContent = message;
            toast.classList.add('show');

            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }