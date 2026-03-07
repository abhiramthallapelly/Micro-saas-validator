package com.microsaas.validator.feature.idea;

import com.microsaas.validator.feature.idea.dto.IdeaDto;
import com.microsaas.validator.feature.idea.service.IdeaService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/ideas")
public class IdeaController {

    private final IdeaService ideaService;

    public IdeaController(IdeaService ideaService) {
        this.ideaService = ideaService;
    }

    @PostMapping
    public ResponseEntity<IdeaDto.Response> createIdea(@Valid @RequestBody IdeaDto.CreateRequest request) {
        return new ResponseEntity<>(ideaService.createIdea(request), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<Page<IdeaDto.Response>> getMyIdeas(Pageable pageable) {
        return ResponseEntity.ok(ideaService.getMyIdeas(pageable));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIdea(@PathVariable UUID id) {
        ideaService.deleteIdea(id);
        return ResponseEntity.noContent().build();
    }
}
