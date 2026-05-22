<?php
namespace App\Http\Controllers;

use App\Models\FaceData;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // POST /api/register
    public function register(Request $request)
    {
        $data = $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users',
            'password' => 'required|min:6',
        ]);

        $user = User::create([
            'name'     => $data['name'],
            'email'    => $data['email'],
            'password' => Hash::make($data['password']),
        ]);

        return response()->json(['message' => 'Registered successfully', 'user_id' => $user->id], 201);
    }

    // POST /api/save-face
    public function saveFace(Request $request)
    {
        $data = $request->validate([
            'user_id'         => 'required|exists:users,id',
            'face_descriptor' => 'required|array|size:128',
        ]);

        FaceData::updateOrCreate(
            ['user_id' => $data['user_id']],
            ['face_descriptor' => json_encode($data['face_descriptor'])]
        );

        return response()->json(['message' => 'Face enrolled successfully']);
    }

    // POST /api/login-face
    public function loginFace(Request $request)
    {
        $data = $request->validate([
            'email'           => 'required|email',
            'face_descriptor' => 'required|array|size:128',
        ]);

        $user = User::where('email', $data['email'])->first();

        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        $faceData = FaceData::where('user_id', $user->id)->first();

        if (!$faceData) {
            return response()->json(['error' => 'No face enrolled for this account'], 422);
        }

        $stored  = json_decode($faceData->face_descriptor, true);
        $input   = $data['face_descriptor'];
        $distance = $this->euclideanDistance($stored, $input);

        if ($distance > 0.5) {
            return response()->json(['error' => 'Face not recognized', 'distance' => $distance], 401);
        }

        return response()->json([
            'message'  => 'Login successful',
            'distance' => $distance,
            'user'     => ['id' => $user->id, 'name' => $user->name, 'email' => $user->email],
        ]);
    }

    private function euclideanDistance(array $a, array $b): float
    {
        $sum = 0.0;
        for ($i = 0; $i < count($a); $i++) {
            $sum += ($a[$i] - $b[$i]) ** 2;
        }
        return sqrt($sum);
    }
}
