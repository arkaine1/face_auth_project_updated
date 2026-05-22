<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('face_data', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->longText('face_descriptor'); // JSON array of 128 floats from face-api.js
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('face_data'); }
};
