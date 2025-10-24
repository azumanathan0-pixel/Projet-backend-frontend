package com.reserve.admin.service;

import com.reserve.admin.model.Reserve;
import com.reserve.admin.repository.ReserveRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ReserveServiceImpl implements ReserveService {

    private final ReserveRepository reserveRepository;

    @Autowired
    public ReserveServiceImpl(ReserveRepository reserveRepository) {
        this.reserveRepository = reserveRepository;
    }

    @Override
    public List<Reserve> getAllReserves() {
        return reserveRepository.findAll();
    }

    @Override
    public Optional<Reserve> getReserveById(Long id) {
        return reserveRepository.findById(id);
    }

    @Override
    public Reserve createReserve(Reserve reserve) {
        // Si besoin, tu peux valider ici la zone avant la sauvegarde
        return reserveRepository.save(reserve);
    }

    @Override
    public Reserve updateReserve(Long id, Reserve reserveDetails) {
        Optional<Reserve> optionalReserve = reserveRepository.findById(id);
        if (optionalReserve.isPresent()) {
            Reserve reserve = optionalReserve.get();
            reserve.setNom(reserveDetails.getNom());
            reserve.setType(reserveDetails.getType());
            reserve.setSuperficie(reserveDetails.getSuperficie());
            reserve.setLocalisation(reserveDetails.getLocalisation());
            reserve.setLatitude(reserveDetails.getLatitude());
            reserve.setLongitude(reserveDetails.getLongitude());
            reserve.setStatut(reserveDetails.getStatut());
            reserve.setZone(reserveDetails.getZone()); // ✅ Prise en compte de la zone
            return reserveRepository.save(reserve);
        }
        return null; // ou lancer une exception personnalisée
    }

    @Override
    public void deleteReserve(Long id) {
        reserveRepository.deleteById(id);
    }
}
